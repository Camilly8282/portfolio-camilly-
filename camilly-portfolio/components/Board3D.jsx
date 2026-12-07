'use client'

/**
 * Placa ESP32 em 3D, modelada só com geometria (sem arquivos externos).
 * O scroll (progress 0..1, em `film.current.p`) controla tudo, como a linha do tempo de um vídeo:
 *   0.00–0.14  hero: a placa flutua e gira devagar
 *   0.14–0.36  processo: a placa desmonta em camadas; faíscas douradas se espalham
 *   0.36–0.58  código: a câmera aproxima do chip e as trilhas acendem em sequência
 *   0.58–0.78  resultado: a placa remonta, vista de cima, com um pulso de luz
 *   0.78–1.00  destaques: a placa gira de frente para o texto
 * Etiquetas (callouts) seguem pontos da placa: `anchors.current[nome]` recebe a posição na tela.
 */
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const GOLD = '#d9b48c'
const PCB = '#1d1611'

const clamp01 = (x) => Math.min(1, Math.max(0, x))
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t) }
const bell = (a, b, c, d, x) => smooth(a, b, x) * (1 - smooth(c, d, x))

/* ---------- câmera: quadros-chave ---------- */
const KEYS = [
  { p: 0.0, pos: [0, 2.3, 5.6], look: [0, 0, 0] },
  { p: 0.14, pos: [0, 2.6, 5.2], look: [0, 0, 0] },
  { p: 0.32, pos: [2.8, 3.4, 3.9], look: [0, 0.4, 0] },
  { p: 0.5, pos: [1.1, 1.9, 2.1], look: [0.0, 0.1, 0] },
  { p: 0.7, pos: [0, 5.4, 0.9], look: [0, 0, 0] },
  { p: 0.88, pos: [-1.6, 2.0, 4.6], look: [0, 0, 0] },
  { p: 1.0, pos: [-1.6, 2.0, 4.6], look: [0, 0, 0] }, // o mergulho no chip é calculado no quadro
]
function camAt(p) {
  let i = 0
  while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++
  const a = KEYS[i], b = KEYS[i + 1]
  const t = smooth(a.p, b.p, p)
  const lerp = (u, v) => u.map((x, k) => x + (v[k] - x) * t)
  // no celular a tela é estreita: a câmera fica mais longe para a placa caber
  const far = typeof window !== 'undefined' && window.innerWidth < 768 ? 1.45 : 1
  const look = lerp(a.look, b.look)
  const pos = lerp(a.pos, b.pos).map((x, k) => look[k] + (x - look[k]) * far)
  return { pos, look }
}

/* ---------- texturas ---------- */
function labelTexture() {
  const c = document.createElement('canvas')
  c.width = 512; c.height = 400
  const g = c.getContext('2d')
  const grd = g.createLinearGradient(0, 0, 512, 400)
  grd.addColorStop(0, '#cfc7ba'); grd.addColorStop(1, '#8d857a')
  g.fillStyle = grd; g.fillRect(0, 0, 512, 400)
  g.fillStyle = '#2b2520'
  g.font = '600 46px sans-serif'; g.fillText('ESP32-WROOM-32', 40, 120)
  g.font = '400 30px sans-serif'; g.fillText('camilly.dev', 40, 180)
  g.fillText('Manaus, AM', 40, 225)
  g.strokeStyle = '#2b2520'; g.lineWidth = 3; g.strokeRect(40, 270, 90, 90)
  g.font = '700 40px sans-serif'; g.fillText('CE', 160, 335)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

/* ---------- trilhas (caminhos em L entre o chip e os pinos) ---------- */
function makeTraces() {
  const traces = []
  for (let i = 0; i < 13; i++) {
    const x = -1.35 + i * 0.19
    const side = i % 2 ? 1 : -1
    const zPin = side * 0.78
    const startX = -0.35 + (i % 7) * 0.2
    const startZ = side * 0.62
    // trecho 1: da borda do chip até a linha do pino; trecho 2: até o pino
    traces.push({ pts: [[startX, startZ], [startX, side * 0.7], [x, side * 0.7], [x, zPin]], delay: i / 13 })
  }
  // trilhas do lado do USB
  ;[-0.3, -0.1, 0.1, 0.3].forEach((z, i) => traces.push({ pts: [[-1.35, z], [-0.95, z], [-0.95, z * 0.6], [-0.4, z * 0.6]], delay: 0.2 + i * 0.1 }))
  return traces
}

function Trace({ pts, delay, film }) {
  const mat = useRef()
  const segs = useMemo(() => {
    const out = []
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, z1] = pts[i], [x2, z2] = pts[i + 1]
      const len = Math.hypot(x2 - x1, z2 - z1)
      if (len < 0.001) continue
      out.push({ pos: [(x1 + x2) / 2, 0.046, (z1 + z2) / 2], len, rot: Math.atan2(z2 - z1, x2 - x1) })
    }
    return out
  }, [pts])
  useFrame(() => {
    const p = film.current.p
    // acende em sequência na cena "código", com um brilho que fica fraco depois
    const lit = smooth(0.38 + delay * 0.14, 0.43 + delay * 0.14, p)
    const after = 1 - smooth(0.6, 0.72, p) * 0.6
    if (mat.current) mat.current.emissiveIntensity = 0.15 + lit * after * 3.2
  })
  return (
    <group>
      {segs.map((s, i) => (
        <mesh key={i} position={s.pos} rotation={[0, -s.rot, 0]}>
          <boxGeometry args={[s.len + 0.016, 0.004, 0.016]} />
          <meshStandardMaterial ref={i === 0 ? mat : undefined} color={GOLD} metalness={1} roughness={0.3} emissive={GOLD} emissiveIntensity={0.15} />
        </mesh>
      ))}
    </group>
  )
}

/* parte que se levanta quando a placa "explode" */
function Layer({ film, level, children, spin = 0 }) {
  const ref = useRef()
  useFrame(() => {
    const e = bell(0.15, 0.27, 0.35, 0.45, film.current.p)
    if (!ref.current) return
    ref.current.position.y = e * level * 0.55
    ref.current.rotation.z = e * spin * 0.25
  })
  return <group ref={ref}>{children}</group>
}

function Pins({ z }) {
  return (
    <group position={[-0.2, 0, z]}>
      <mesh position={[0, -0.09, 0]}>
        <boxGeometry args={[2.85, 0.1, 0.1]} />
        <meshStandardMaterial color="#120e0b" roughness={0.6} />
      </mesh>
      {Array.from({ length: 15 }, (_, i) => (
        <mesh key={i} position={[-1.33 + i * 0.19, -0.3, 0]}>
          <boxGeometry args={[0.025, 0.42, 0.025]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} />
        </mesh>
      ))}
    </group>
  )
}

function Board({ film, anchors }) {
  const group = useRef()
  const led = useRef()
  const { camera, size, pointer } = useThree()
  const label = useMemo(() => labelTexture(), [])
  const traces = useMemo(() => makeTraces(), [])
  const look = useMemo(() => new THREE.Vector3(), [])
  const tmp = useMemo(() => new THREE.Vector3(), [])

  // pontos que recebem etiquetas na tela
  const POINTS = useMemo(() => ({
    chip: new THREE.Vector3(0.35, 0.25, 0),
    usb: new THREE.Vector3(-1.62, 0.15, 0),
    pins: new THREE.Vector3(0.6, -0.3, 0.78),
    antenna: new THREE.Vector3(1.42, 0.12, -0.3),
    led: new THREE.Vector3(-1.22, 0.12, 0.42),
  }), [])

  const fit = useRef({ s: 1, off: 0 })
  const corners = useMemo(() => {
    const out = []
    for (const x of [-1.75, 1.65]) for (const y of [-0.5, 0.2]) for (const z of [-0.9, 0.9]) out.push(new THREE.Vector3(x, y, z))
    return out
  }, [])
  const chipTop = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    const p = film.current.p
    const t = state.clock.elapsedTime
    // câmera
    const k = camAt(p)
    let pos = k.pos, lk = k.look
    // mergulho: nos últimos 12% a câmera desce até a tampa do chip e atravessa
    const dive = smooth(0.88, 1, p)
    if (dive > 0 && group.current) {
      chipTop.set(0.35, 0.17, 0)
      group.current.localToWorld(chipTop)
      const above = [chipTop.x, chipTop.y + 0.02 + (1 - dive) * 1.2, chipTop.z + (1 - dive) * 0.6]
      pos = pos.map((v, i) => v + (above[i] - v) * dive)
      lk = lk.map((v, i) => v + ([chipTop.x, chipTop.y - 0.4, chipTop.z][i] - v) * dive)
    }
    camera.position.lerp(tmp.set(...pos), 0.12)
    look.lerp(tmp.set(...lk), 0.12)
    camera.lookAt(look)

    // hero: a placa cabe na faixa livre entre CAMILLY e ALMEIDA (medida no DOM), com margem
    const band = film.current.band
    const hw = 1 - smooth(0.05, 0.14, p)
    if (group.current) {
      let targetS = 1, targetOff = 0
      if (band && hw > 0.001) {
        let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity
        camera.clearViewOffset()
        camera.updateMatrixWorld()
        for (const c of corners) {
          tmp.copy(c); group.current.localToWorld(tmp); tmp.project(camera)
          const sy = (-tmp.y * 0.5 + 0.5) * size.height, sx = (tmp.x * 0.5 + 0.5) * size.width
          minY = Math.min(minY, sy); maxY = Math.max(maxY, sy); minX = Math.min(minX, sx); maxX = Math.max(maxX, sx)
        }
        const projH = (maxY - minY) / fit.current.s, projW = (maxX - minX) / fit.current.s
        const bandH = (band.bottom - band.top) * 0.84
        const sFit = Math.min(1.3, bandH / projH, (size.width * 0.86) / projW)
        targetS = 1 + (sFit - 1) * hw
        const centerNow = (minY + maxY) / 2
        targetOff = (centerNow - (band.top + band.bottom) / 2) * hw
      }
      fit.current.s += (targetS - fit.current.s) * 0.2
      fit.current.off += (targetOff - fit.current.off) * 0.2
      if (Math.abs(fit.current.off) > 0.5) camera.setViewOffset(size.width, size.height, 0, fit.current.off, size.width, size.height)
      else camera.clearViewOffset()
    }
    // placa: flutua, gira devagar, responde ao mouse
    if (group.current) {
      const idle = 1 - smooth(0.4, 0.5, p) * (1 - smooth(0.62, 0.72, p))
      group.current.rotation.y = -0.45 + Math.min(p, 0.88) * 1.1 + Math.sin(t * 0.35) * 0.18 * idle + pointer.x * 0.15
      group.current.rotation.x = Math.sin(t * 0.5) * 0.04 * idle - pointer.y * 0.08
      group.current.position.y = Math.sin(t * 0.8) * 0.06 * idle
      // pulso do "resultado"
      const pulse = bell(0.62, 0.68, 0.72, 0.8, p)
      group.current.scale.setScalar(fit.current.s * (1 + pulse * 0.04))
    }
    if (led.current) led.current.emissiveIntensity = 2 + Math.sin(t * 3) * 1.2 + bell(0.6, 0.66, 0.74, 0.8, p) * 8
    // etiquetas: projeta pontos da placa para a tela
    if (anchors && group.current) {
      const out = anchors.current
      for (const [name, v] of Object.entries(POINTS)) {
        tmp.copy(v)
        // segue a camada que se levanta
        const e = bell(0.15, 0.27, 0.35, 0.45, p)
        if (name === 'chip') tmp.y += e * 2 * 0.55
        if (name === 'usb' || name === 'led') tmp.y += e * (name === 'led' ? 3 : 2) * 0.55
        if (name === 'pins') tmp.y -= e * 0.55
        group.current.localToWorld(tmp)
        tmp.project(camera)
        out[name] = { x: (tmp.x * 0.5 + 0.5) * size.width, y: (-tmp.y * 0.5 + 0.5) * size.height, front: tmp.z < 1 }
      }
      out.p = p
      out.tick?.()
    }
  })

  return (
    <group ref={group}>
      {/* PCB */}
      <mesh>
        <boxGeometry args={[3.3, 0.08, 1.72]} />
        <meshStandardMaterial color={PCB} roughness={0.55} metalness={0.15} />
      </mesh>
      {/* furos/pads nas bordas */}
      {[-0.78, 0.78].map((z) =>
        Array.from({ length: 15 }, (_, i) => (
          <mesh key={`${z}-${i}`} position={[-1.53 + i * 0.19, 0.042, z]}>
            <cylinderGeometry args={[0.045, 0.045, 0.004, 16]} />
            <meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} />
          </mesh>
        )),
      )}
      {traces.map((tr, i) => <Trace key={i} {...tr} film={film} />)}

      {/* antena em zigue-zague */}
      <group position={[1.3, 0.045, 0]}>
        {Array.from({ length: 6 }, (_, i) => (
          <mesh key={i} position={[0.05 + i * 0.045, 0, 0]}>
            <boxGeometry args={[0.016, 0.004, 0.9]} />
            <meshStandardMaterial color={GOLD} metalness={1} roughness={0.3} emissive={GOLD} emissiveIntensity={0.3} />
          </mesh>
        ))}
      </group>

      {/* pinos (descem quando explode) */}
      <Layer film={film} level={-1}>
        <Pins z={0.78} />
        <Pins z={-0.78} />
      </Layer>

      {/* módulo ESP32 com blindagem metálica */}
      <Layer film={film} level={2} spin={0.3}>
        <mesh position={[0.35, 0.1, 0]}>
          <boxGeometry args={[1.55, 0.12, 1.22]} />
          <meshStandardMaterial color="#b8b1a6" metalness={1} roughness={0.22} />
        </mesh>
        <mesh position={[0.35, 0.161, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.45, 1.12]} />
          <meshStandardMaterial map={label} metalness={0.6} roughness={0.35} />
        </mesh>
      </Layer>

      {/* chip conversor USB-serial e regulador */}
      <Layer film={film} level={1.4}>
        <mesh position={[-0.72, 0.075, -0.38]}>
          <boxGeometry args={[0.36, 0.07, 0.36]} />
          <meshStandardMaterial color="#0f0c0a" roughness={0.4} />
        </mesh>
        <mesh position={[-0.72, 0.075, 0.42]}>
          <boxGeometry args={[0.3, 0.07, 0.2]} />
          <meshStandardMaterial color="#0f0c0a" roughness={0.4} />
        </mesh>
      </Layer>

      {/* conector USB */}
      <Layer film={film} level={2} spin={-0.4}>
        <mesh position={[-1.55, 0.11, 0]}>
          <boxGeometry args={[0.36, 0.16, 0.46]} />
          <meshStandardMaterial color="#cfc7ba" metalness={1} roughness={0.18} />
        </mesh>
      </Layer>

      {/* botões, LED e componentes pequenos */}
      <Layer film={film} level={3} spin={0.6}>
        {[-0.62, 0.62].map((z) => (
          <group key={z} position={[-1.12, 0.07, z]}>
            <mesh>
              <boxGeometry args={[0.24, 0.06, 0.2]} />
              <meshStandardMaterial color="#cfc7ba" metalness={1} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.05, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 0.05, 20]} />
              <meshStandardMaterial color="#120e0b" roughness={0.5} />
            </mesh>
          </group>
        ))}
        <mesh position={[-1.22, 0.065, 0.42]}>
          <boxGeometry args={[0.08, 0.04, 0.05]} />
          <meshStandardMaterial ref={led} color="#ffd9a8" emissive="#ffb070" emissiveIntensity={2} />
        </mesh>
        {[
          [-0.35, 0.65], [-0.2, 0.66], [-0.05, 0.65], [-1.0, 0.15], [-1.0, -0.15],
          [-0.4, -0.66], [-0.25, -0.66], [1.18, 0.6], [1.18, -0.6], [-0.45, 0.2],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 0.06, z]}>
            <boxGeometry args={[0.09, 0.04, 0.05]} />
            <meshStandardMaterial color={i % 3 ? '#8a6a4b' : '#2b2520'} metalness={0.4} roughness={0.5} />
          </mesh>
        ))}
      </Layer>
    </group>
  )
}

/* faíscas douradas: espalham quando a placa desmonta (como as migalhas do reel) */
function Sparks({ film, count = 900 }) {
  const ref = useRef()
  const data = useMemo(() => {
    const dir = new Float32Array(count * 3)
    const base = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1)
      const r = 1.4 + Math.random() * 2.8
      dir.set([Math.sin(b) * Math.cos(a) * r, Math.cos(b) * r * 0.7, Math.sin(b) * Math.sin(a) * r], i * 3)
      base.set([(Math.random() - 0.5) * 3, (Math.random() - 0.5) * 0.2, (Math.random() - 0.5) * 1.6], i * 3)
    }
    return { dir, base, pos: Float32Array.from(base) }
  }, [count])
  const map = useMemo(() => {
    const c = document.createElement('canvas'); c.width = c.height = 64
    const g = c.getContext('2d')
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
    grd.addColorStop(0, 'rgba(255,240,215,1)'); grd.addColorStop(0.35, 'rgba(232,190,140,.7)'); grd.addColorStop(1, 'rgba(232,190,140,0)')
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64)
    return new THREE.CanvasTexture(c)
  }, [])
  useFrame((state) => {
    const p = film.current.p
    const t = state.clock.elapsedTime
    // sempre um pouco de poeira de luz; explode no "processo" e no pulso do "resultado"
    const burst = Math.max(bell(0.13, 0.27, 0.36, 0.5, p), bell(0.62, 0.7, 0.8, 0.95, p) * 0.7)
    const s = 0.25 + burst
    const arr = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count * 3; i += 3) {
      const w = Math.sin(t * 0.6 + i) * 0.04
      arr[i] = data.base[i] * 0.3 + data.dir[i] * s + w
      arr[i + 1] = data.base[i + 1] + data.dir[i + 1] * s + Math.sin(t * 0.5 + i * 0.3) * 0.08
      arr[i + 2] = data.base[i + 2] * 0.3 + data.dir[i + 2] * s + w
    }
    ref.current.geometry.attributes.position.needsUpdate = true
    ref.current.material.opacity = 0.35 + burst * 0.65
    ref.current.rotation.y = t * 0.03
  })
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.pos, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} map={map} transparent depthWrite={false} blending={THREE.AdditiveBlending} color="#ffd8a8" opacity={0.5} />
    </points>
  )
}

function Studio({ bloom }) {
  const { gl, scene, camera, size } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    scene.environmentIntensity = 0.55
    return () => { env.dispose(); pm.dispose() }
  }, [gl, scene])
  const composer = useMemo(() => {
    if (!bloom) return null
    const c = new EffectComposer(gl)
    c.addPass(new RenderPass(scene, camera))
    c.addPass(new UnrealBloomPass(new THREE.Vector2(size.width, size.height), 0.75, 0.55, 0.78))
    c.addPass(new OutputPass())
    return c
  }, [gl, scene, camera, bloom]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!composer) return
    composer.setPixelRatio(gl.getPixelRatio())
    composer.setSize(size.width, size.height)
  }, [composer, size, gl])
  useFrame(() => { if (composer) composer.render() }, composer ? 1 : 0)
  return (
    <>
      <ambientLight intensity={0.15} />
      <spotLight position={[3, 6, 3]} angle={0.5} penumbra={0.8} intensity={60} color="#ffe2c2" />
      <pointLight position={[-3, 1.5, -2]} intensity={14} color="#b4865a" />
      <pointLight position={[0, -2, 2]} intensity={4} color="#f4f1ec" />
    </>
  )
}

export default function Board3D({ film, anchors, active = true }) {
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={mobile ? [1, 1.5] : [1, 1.75]}
      camera={{ position: [0, 2.3, 5.6], fov: mobile ? 52 : 38 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => { gl.setClearColor('#1c1612'); gl.toneMappingExposure = 1.05 }}
    >
      <Studio bloom />
      <Board film={film} anchors={anchors} />
      <Sparks film={film} count={mobile ? 450 : 900} />
    </Canvas>
  )
}
