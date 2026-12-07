'use client'

/**
 * Revelação com o mouse: uma lanterna (círculo) revela uma camada escondida (`reveal`)
 * por cima de um fundo. O conteúdo principal (children) fica SEMPRE legível, parado ou não.
 * Sem mouse (toque) a lanterna anda sozinha devagar; com movimento reduzido, fica parada no centro.
 */
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate, animate } from 'framer-motion'
import { useReduced } from './useReduced'

export default function Spotlight({ reveal, children, className = '', size = 240 }) {
  const ref = useRef(null)
  const reduce = useReduced()
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const x = useSpring(mx, { stiffness: 120, damping: 20 })
  const y = useSpring(my, { stiffness: 120, damping: 20 })
  const mask = useMotionTemplate`radial-gradient(circle ${size}px at ${x}% ${y}%, #000 0%, rgba(0,0,0,.6) 45%, transparent 100%)`
  const [fine, setFine] = useState(true)

  useEffect(() => {
    const f = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    setFine(f)
    if (f || reduce) return
    // toque: a lanterna percorre a área sozinha
    const a = animate(mx, [20, 80, 35, 70, 20], { duration: 14, repeat: Infinity, ease: 'easeInOut' })
    const b = animate(my, [35, 60, 70, 30, 35], { duration: 11, repeat: Infinity, ease: 'easeInOut' })
    return () => { a.stop(); b.stop() }
  }, [reduce, mx, my])

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      onPointerMove={(e) => {
        if (!fine) return
        const r = ref.current.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 100)
        my.set(((e.clientY - r.top) / r.height) * 100)
      }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ WebkitMaskImage: mask, maskImage: mask }}
      >
        {reveal}
      </motion.div>
      <div className="relative">{children}</div>
    </div>
  )
}
