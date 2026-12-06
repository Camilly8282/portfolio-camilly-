'use client'

/**
 * Campo de partículas em duas cores — o "Encontro das Águas".
 * Metade dos pontos é de uma água (cor A), metade da outra (cor B).
 * As formas são calculadas por índice, então a cor de cada ponto define o seu papel em cada forma.
 *
 * Controle: `state.current = { a: 'forma', b: 'forma', t: 0..1 }`
 * O alvo é a mistura entre as formas a e b; os pontos perseguem o alvo com amortecimento.
 */
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

const COUNT = 3600

/* ---------- formas ---------- */
const rand = (seed) => {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

function build(name, n) {
  const out = new Float32Array(n * 3)
  const r = rand(name.length * 9301 + 49297)
  const half = n / 2
  for (let i = 0; i < n; i++) {
    const side = i < half ? 0 : 1 // 0 = água A, 1 = água B
    const k = side ? i - half : i // índice dentro da metade
    const u = k / half
    let x = 0, y = 0, z = 0
    switch (name) {
      case 'waters': {
        // duas fitas paralelas que correm lado a lado sem se misturar
        const along = (u - 0.5) * 7
        const across = (r() - 0.5) * 0.9
        x = along
        y = (side ? -0.55 : 0.55) + across * 0.9
        z = (r() - 0.5) * 1.2
        break
      }
      case 'chaos': {
        x = (r() - 0.5) * 7
        y = (r() - 0.5) * 4.2
        z = (r() - 0.5) * 4
        break
      }
      case 'grid': {
        // grade 3D ordenada (código)
        const s = Math.round(Math.cbrt(n)) // ~15
        const gi = i % s, gj = Math.floor(i / s) % s, gk = Math.floor(i / (s * s))
        const step = 3.4 / s
        x = (gi - s / 2) * step * 1.6
        y = (gj - s / 2) * step
        z = (gk - s / 2) * step
        break
      }
      case 'flow': {
        // um único rio: as duas águas trançadas
        const t = u * Math.PI * 4
        const along = (u - 0.5) * 7.5
        const phase = side ? Math.PI : 0
        x = along
        y = Math.sin(t + phase) * 0.45 + (r() - 0.5) * 0.35
        z = Math.cos(t + phase) * 0.45 + (r() - 0.5) * 0.35
        break
      }
      case 'lattice': {
        // clusters de caixas (peças entre filiais)
        const c = i % 9
        const cx = (c % 3) - 1, cy = Math.floor(c / 3) - 1
        x = cx * 1.9 + (r() - 0.5) * 0.9
        y = cy * 1.25 + (r() - 0.5) * 0.9
        z = (r() - 0.5) * 0.9
        // empurra para a superfície da caixa
        const ax = Math.floor(r() * 3)
        const sgn = r() < 0.5 ? -0.45 : 0.45
        if (ax === 0) x = cx * 1.9 + sgn
        else if (ax === 1) y = cy * 1.25 + sgn
        else z = sgn
        break
      }
      case 'sheets': {
        // folhas empilhadas (notas fiscais)
        const layers = 7
        const L = i % layers
        x = (r() - 0.5) * 2.6 + L * 0.28 - 1
        y = (r() - 0.5) * 3.2 - L * 0.12
        z = L * 0.32 - 1
        break
      }
      case 'wave': {
        // superfície de onda sonora
        const gx = (r() - 0.5) * 7
        const gz = (r() - 0.5) * 3
        x = gx
        z = gz
        y = Math.sin(gx * 1.6) * 0.7 * Math.cos(gz * 0.8) + (side ? 0.04 : -0.04)
        break
      }
      case 'leaf': {
        // folha: contorno + nervuras
        const t = r() * Math.PI
        const w = Math.sin(t) * (0.9 + 0.15 * Math.sin(3 * t))
        const along = Math.cos(t) * 2.4
        const fill = side ? r() : Math.pow(r(), 0.2)
        x = along
        y = (r() < 0.5 ? -1 : 1) * w * fill + Math.sin(along * 0.6) * 0.3
        z = (r() - 0.5) * 0.25 + along * along * 0.05
        break
      }
      case 'rings': {
        // anéis concêntricos (canis / reservas)
        const ring = (i % 5) + 1
        const a = r() * Math.PI * 2
        const rad = ring * 0.42
        x = Math.cos(a) * rad
        y = Math.sin(a) * rad * 0.62
        z = (ring - 3) * 0.18 + (r() - 0.5) * 0.1
        break
      }
      default:
        break
    }
    out[i * 3] = x
    out[i * 3 + 1] = y
    out[i * 3 + 2] = z
  }
  return out
}

const SHAPES = ['waters', 'chaos', 'grid', 'flow', 'lattice', 'sheets', 'wave', 'leaf', 'rings']

function dotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  g.beginPath()
  g.arc(32, 32, 28, 0, Math.PI * 2)
  g.fillStyle = '#fff'
  g.fill()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function Field({ state, colors, size, reduced }) {
  const ref = useRef()
  const group = useRef()
  const { pointer } = useThree()
  const shapes = useMemo(() => Object.fromEntries(SHAPES.map((s) => [s, build(s, COUNT)])), [])
  const start = state.current?.a || 'chaos'
  const positions = useMemo(() => Float32Array.from(reduced ? shapes[start] : shapes.chaos), [shapes, start, reduced])
  const colorArr = useMemo(() => {
    const a = new THREE.Color(colors[0]), b = new THREE.Color(colors[1])
    const arr = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      const c = i < COUNT / 2 ? a : b
      arr.set([c.r, c.g, c.b], i * 3)
    }
    return arr
  }, [colors])
  const map = useMemo(() => dotTexture(), [])

  useFrame((_, dt) => {
    const s = state.current || { a: 'chaos', b: 'chaos', t: 0 }
    const A = shapes[s.a], B = shapes[s.b]
    const t = s.t || 0
    const time = performance.now() / 1000
    const k = reduced ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 3.2)
    const attr = ref.current.geometry.attributes.position
    const p = attr.array
    for (let i = 0; i < COUNT * 3; i += 3) {
      const tx = A[i] + (B[i] - A[i]) * t
      let ty = A[i + 1] + (B[i + 1] - A[i + 1]) * t
      const tz = A[i + 2] + (B[i + 2] - A[i + 2]) * t
      if (!reduced) ty += Math.sin(tx * 1.2 + time * 0.9 + i * 0.0007) * 0.06
      p[i] += (tx - p[i]) * k
      p[i + 1] += (ty - p[i + 1]) * k
      p[i + 2] += (tz - p[i + 2]) * k
    }
    attr.needsUpdate = true
    if (!reduced && group.current) {
      group.current.rotation.y += (pointer.x * 0.35 + Math.sin(time * 0.15) * 0.15 - group.current.rotation.y) * 0.04
      group.current.rotation.x += (-pointer.y * 0.2 - group.current.rotation.x) * 0.04
    }
  })

  return (
    <group ref={group}>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colorArr, 3]} />
        </bufferGeometry>
        <pointsMaterial size={size} vertexColors map={map} alphaTest={0.5} sizeAttenuation transparent depthWrite={false} />
      </points>
    </group>
  )
}

export default function Particles({ state, colors = ['#1c1612', '#b4865a'], size = 0.045, className = '', camZ = 6 }) {
  const wrap = useRef(null)
  const [visible, setVisible] = useState(true)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    if (wrap.current) io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className={className} aria-hidden="true">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, camZ], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Field state={state} colors={colors} size={size} reduced={reduced} />
      </Canvas>
    </div>
  )
}
