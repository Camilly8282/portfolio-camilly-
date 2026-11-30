import { useEffect, useRef } from 'react'

/**
 * Fundo animado: grade de pontos que "respira" com uma onda suave
 * e reage ao cursor — os pontos crescem, acendem em azul e se afastam do mouse.
 * Em telas de toque, um cursor virtual passeia sozinho.
 */
export default function InteractiveBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const touch = window.matchMedia?.('(hover: none)').matches

    let w = 0
    let h = 0
    let dpr = 1
    let dots = []
    let raf = 0
    let running = true
    const GAP = 30
    const R = 170
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      for (let y = GAP / 2; y < h + GAP; y += GAP) {
        for (let x = GAP / 2; x < w + GAP; x += GAP) dots.push({ x, y, ox: 0, oy: 0 })
      }
    }

    const onMove = (e) => {
      mouse.tx = e.clientX
      mouse.ty = e.clientY
      mouse.active = true
    }
    const onLeave = () => {
      mouse.active = false
      mouse.tx = -9999
      mouse.ty = -9999
    }

    const draw = (time) => {
      const t = time / 1000
      if (touch) {
        mouse.tx = w * (0.5 + 0.35 * Math.sin(t * 0.35))
        mouse.ty = h * (0.45 + 0.3 * Math.sin(t * 0.5 + 1.3))
      }
      mouse.x += (mouse.tx - mouse.x) * 0.12
      mouse.y += (mouse.ty - mouse.y) * 0.12

      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        const wave = reduce ? 0 : Math.sin(d.x * 0.012 + t * 0.9) * Math.cos(d.y * 0.014 - t * 0.6)
        const dx = d.x - mouse.x
        const dy = d.y - mouse.y
        const dist = Math.hypot(dx, dy)
        const k = dist < R ? 1 - dist / R : 0
        const push = k * k * 14
        const tx = dist > 0 ? (dx / dist) * push : 0
        const ty = dist > 0 ? (dy / dist) * push : 0
        d.ox += (tx - d.ox) * 0.15
        d.oy += (ty - d.oy) * 0.15

        const size = 0.9 + k * 2.2 + wave * 0.35
        if (k > 0.02) {
          ctx.fillStyle = `rgba(77, 155, 255, ${0.12 + k * 0.75})`
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${0.07 + (wave + 1) * 0.035})`
        }
        ctx.beginPath()
        ctx.arc(d.x + d.ox, d.y + d.oy, Math.max(0.4, size), 0, Math.PI * 2)
        ctx.fill()
      }

      if (mouse.x > -1000) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, R * 1.6)
        g.addColorStop(0, 'rgba(77, 155, 255, 0.07)')
        g.addColorStop(1, 'rgba(77, 155, 255, 0)')
        ctx.fillStyle = g
        ctx.fillRect(mouse.x - R * 1.6, mouse.y - R * 1.6, R * 3.2, R * 3.2)
      }

      if (running) raf = requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      running = !document.hidden
      if (running) raf = requestAnimationFrame(draw)
      else cancelAnimationFrame(raf)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    raf = requestAnimationFrame(draw)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} className="bg-canvas" aria-hidden="true" />
}
