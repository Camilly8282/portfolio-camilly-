'use client'

/** Botão/link magnético: puxa até `strength` px em direção ao cursor. Sem mouse, fica parado. */
import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useReduced } from './useReduced'

export default function Magnetic({ children, strength = 10, className = '' }) {
  const ref = useRef(null)
  const reduce = useReduced()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 15 })
  if (reduce) return <span className={className}>{children}</span>
  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = ref.current.getBoundingClientRect()
        x.set(((e.clientX - r.left) / r.width - 0.5) * strength * 2)
        y.set(((e.clientY - r.top) / r.height - 0.5) * strength * 2)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.span>
  )
}
