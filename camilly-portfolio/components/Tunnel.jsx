'use client'

/**
 * O lado de dentro da placa: um corredor de trilhas douradas em profundidade, fixo atrás das salas.
 * Cada seção [data-room] tem um portal (moldura de luz) no corredor. A câmera avança em Z conforme o scroll:
 * quando o topo de uma sala chega ao topo da tela, a câmera está cruzando o portal dela.
 * Também mostra, à direita, em que sala você está (e deixa pular para outra).
 */
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

export const ROOMS = [
  { id: 'topo', label: 'Placa' },
  { id: 'projetos', label: 'Destaques' },
  { id: 'todos', label: 'Projetos' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'junto', label: 'O que vem junto' },
  { id: 'stack', label: 'Stack' },
  { id: 'contato', label: 'Contato' },
]
const GAP = 16 // distância entre portais
const W = 4.2, H = 2.6 // meia largura e meia altura do corredor
const GOLD = new THREE.Color('#d9b48c')

const gateZ = (i) => -(i - 1) * GAP // sala 1 (Destaques) no z = 0

/* trilhas: segmentos retos com desvios em 90°, no chão, no teto e nas paredes */
function buildTraces(zStart, zEnd, seed = 7) {
  let s = seed
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
  const segs = [], pads = []
  const surfaces = [
    { axis: 'x', fixed: ['y', -H], span: W }, // chão
    { axis: 'x', fixed: ['y', H], span: W }, // teto
    { axis: 'y', fixed: ['x', -W], span: H }, // parede esquerda
    { axis: 'y', fixed: ['x', W], span: H }, // parede direita
  ]
  surfaces.forEach((sf) => {
    const lanes = sf.axis === 'x' ? 7 : 4
    for (let l = 0; l < lanes; l++) {
      let across = -sf.span + ((l + 0.5) / lanes) * sf.span * 2
      let z = zStart - r() * 4
      while (z > zEnd) {
        const len = 1.5 + r() * 5
        const p = { z: z - len / 2, len, across, sf }
        segs.push(p)
        z -= len
        if (r() < 0.55) {
          // desvio lateral curto
          const jog = (r() < 0.5 ? -1 : 1) * (0.18 + r() * 0.2)
          const na = Math.max(-sf.span + 0.1, Math.min(sf.span - 0.1, across + jog))
          segs.push({ jog: true, z, from: across, to: na, sf })
          pads.push({ z, across: na, sf })
          across = na
        }
        if (r() < 0.12) pads.push({ z, across, sf })
        z -= 0.02
      }
    }
  })
  return { segs, pads }
}

function place(o, sf, across, z) {
  if (sf.axis === 'x') { o.position.set(across, sf.fixed[1], z) } else { o.position.set(sf.fixed[1], across, z) }
}

function Corridor({ cam, mobile }) {
  const lines = useRef(), pads = useRef()
  const zEnd = gateZ(ROOMS.length) - 30
  const { segs, pads: padList } = useMemo(() => buildTraces(GAP * 1.5, zEnd), [zEnd])
  useEffect(() => {
    const o = new THREE.Object3D()
    segs.forEach((sg, i) => {
      if (sg.jog) {
        const mid = (sg.from + sg.to) / 2, len = Math.abs(sg.to - sg.from) + 0.02
        place(o, sg.sf, mid, sg.z)
        o.scale.set(sg.sf.axis === 'x' ? len : 0.012, sg.sf.axis === 'x' ? 0.012 : len, 0.012)
      } else {
        place(o, sg.sf, sg.across, sg.z)
        o.scale.set(0.012, 0.012, sg.len)
      }
      o.updateMatrix()
      lines.current.setMatrixAt(i, o.matrix)
    })
    lines.current.instanceMatrix.needsUpdate = true
    padList.forEach((p, i) => {
      place(o, p.sf, p.across, p.z)
      o.scale.set(0.05, 0.05, 0.05)
      o.rotation.set(p.sf.axis === 'x' ? 0 : 0, 0, p.sf.axis === 'x' ? 0 : Math.PI / 2)
      o.updateMatrix()
      pads.current.setMatrixAt(i, o.matrix)
      o.rotation.set(0, 0, 0)
    })
    pads.current.instanceMatrix.needsUpdate = true
  }, [segs, padList])
  return (
    <group>
      <instancedMesh ref={lines} args={[null, null, segs.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#5a4532" emissive={GOLD} emissiveIntensity={mobile ? 0.55 : 0.32} metalness={0.8} roughness={0.4} />
      </instancedMesh>
      <instancedMesh ref={pads} args={[null, null, padList.length]}>
        <cylinderGeometry args={[1, 1, 0.3, 14]} />
        <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={0.9} metalness={1} roughness={0.3} />
      </instancedMesh>
      {ROOMS.slice(1).map((r, i) => <Gate key={r.id} z={gateZ(i + 1)} cam={cam} />)}
    </group>
  )
}

/* portal: moldura de luz que acende quando a câmera se aproxima */
function Gate({ z, cam }) {
  const mat = useRef()
  const w = W * 0.82, h = H * 0.82, t = 0.035
  useFrame(() => {
    const d = Math.abs(cam.current.z - z)
    if (mat.current) mat.current.emissiveIntensity = 0.35 + Math.max(0, 1 - d / 9) * 2.2
  })
  return (
    <group position={[0, 0, z]}>
      {[
        [0, h, w * 2 + t, t], [0, -h, w * 2 + t, t], [-w, 0, t, h * 2], [w, 0, t, h * 2],
      ].map(([x, y, sx, sy], i) => (
        <mesh key={i} position={[x, y, 0]}>
          <boxGeometry args={[sx, sy, t]} />
          <meshStandardMaterial ref={i === 0 ? mat : undefined} color={GOLD} emissive={GOLD} emissiveIntensity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

function Dust({ count, cam }) {
  const ref = useRef()
  const zSpan = GAP * ROOMS.length + 40
  const pos = useMemo(() => {
    const a = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) a.set([(Math.random() - 0.5) * W * 1.9, (Math.random() - 0.5) * H * 1.9, GAP - Math.random() * zSpan], i * 3)
    return a
  }, [count, zSpan])
  useFrame((s) => { if (ref.current) ref.current.position.y = Math.sin(s.clock.elapsedTime * 0.2) * 0.1 })
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry>
      <pointsMaterial size={0.03} color="#ffd8a8" transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

function Rig({ cam, bloom }) {
  const { camera, gl, scene, size, pointer } = useThree()
  const composer = useMemo(() => {
    if (!bloom) return null
    const c = new EffectComposer(gl)
    c.addPass(new RenderPass(scene, camera))
    c.addPass(new UnrealBloomPass(new THREE.Vector2(size.width, size.height), 0.45, 0.4, 0.72))
    c.addPass(new OutputPass())
    return c
  }, [gl, scene, camera, bloom]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    scene.fog = new THREE.Fog('#120e0b', 2.5, 20)
    if (composer) { composer.setPixelRatio(gl.getPixelRatio()); composer.setSize(size.width, size.height) }
  }, [composer, size, gl, scene])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    const z = cam.current.z
    camera.position.x += (pointer.x * 0.35 + Math.sin(t * 0.3) * 0.1 - camera.position.x) * 0.05
    camera.position.y += (pointer.y * 0.3 + Math.sin(t * 0.4) * 0.08 - camera.position.y) * 0.05
    camera.position.z += (z - camera.position.z) * 0.15
    camera.lookAt(camera.position.x * 0.3, camera.position.y * 0.3, camera.position.z - 10)
    camera.rotation.z = Math.sin(t * 0.25) * 0.01
    if (composer) composer.render()
  }, composer ? 1 : 0)
  return <ambientLight intensity={0.2} />
}

export default function Tunnel() {
  const cam = useRef({ z: gateZ(1) + GAP * 0.6 })
  const [on, setOn] = useState(false)
  const [room, setRoom] = useState(0)
  const [mobile, setMobile] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    setMobile(window.innerWidth < 768)
    const r = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReduced(r)
    const els = ROOMS.map((x) => document.getElementById(x.id))
    // mapeia o scroll para a profundidade: cada portal corresponde ao topo da sua sala
    let marks = []
    const measure = () => {
      marks = els.map((el, i) => ({ y: el ? el.getBoundingClientRect().top + scrollY : 0, z: gateZ(i) }))
      marks[0] = { y: marks[1].y - innerHeight, z: gateZ(1) + GAP * 0.6 }
    }
    const update = () => {
      const y = scrollY
      let z = marks[0].z
      for (let i = 0; i < marks.length - 1; i++) {
        const a = marks[i], b = marks[i + 1]
        if (y >= a.y) z = a.z + (b.z - a.z) * Math.min(1, (y - a.y) / Math.max(1, b.y - a.y))
      }
      const last = marks[marks.length - 1]
      if (y > last.y) z = last.z - Math.min(GAP * 0.8, (y - last.y) / innerHeight * GAP * 0.5)
      if (!r) cam.current.z = z
      setOn(y > marks[0].y - innerHeight * 0.2)
      let cur = 0
      els.forEach((el, i) => { if (el && el.getBoundingClientRect().top < innerHeight * 0.5) cur = i })
      setRoom(cur)
    }
    measure(); update()
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: () => { measure(); update() } })
    window.addEventListener('resize', measure)
    return () => { st.kill(); window.removeEventListener('resize', measure) }
  }, [])

  const go = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.6 })
    else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <>
      <div aria-hidden="true" className="fixed inset-0 z-0" style={{ visibility: on ? 'visible' : 'hidden' }}>
        <Canvas
          frameloop={on && !reduced ? 'always' : on ? 'demand' : 'never'}
          dpr={mobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 0, gateZ(1) + GAP * 0.6], fov: mobile ? 75 : 62, near: 0.1, far: 60 }}
          gl={{ antialias: !mobile, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => gl.setClearColor('#120e0b')}
        >
          <Rig cam={cam} bloom={!mobile} />
          <Corridor cam={cam} mobile={mobile} />
          <Dust count={mobile ? 500 : 1400} cam={cam} />
        </Canvas>
        {/* escurece o centro para o texto das salas ficar sempre legível */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(18,14,11,.72)_0%,rgba(18,14,11,.5)_55%,rgba(18,14,11,.75)_100%)]" />
      </div>

      {/* indicador de sala (desktop) */}
      <nav
        aria-label="Salas"
        className={`fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 md:block ${room > 0 ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <ol className="flex flex-col items-end gap-3">
          {ROOMS.map((r, i) => (
            <li key={r.id}>
              <button type="button" onClick={() => go(r.id)} aria-label={r.label} className="group flex items-center gap-3 py-1 text-sm text-espuma" aria-current={room === i ? 'true' : undefined}>
                <span className="translate-x-2 rounded-full bg-[#120e0b]/90 px-3 py-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">{r.label}</span>
                <motion.span
                  className="block h-px bg-barrento-claro"
                  animate={{ width: room === i ? 36 : 14, opacity: room === i ? 1 : 0.45 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
