'use client'

/**
 * Cartão com tilt 3D e brilho (padrão "3D card / glare", escrito com Framer Motion).
 * - Mouse: inclina até `max` graus e o brilho segue o cursor.
 * - Toque / sem mouse: a inclinação acompanha o scroll quando o cartão cruza a tela.
 * - Movimento reduzido: cartão parado.
 */
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll, useMotionTemplate } from 'framer-motion'
import { useReduced } from './useReduced'

export default function TiltCard({ children, className = '', max = 10, glare = true }) {
  const ref = useRef(null)
  const reduce = useReduced()
  const [fine, setFine] = useState(false)
  useEffect(() => { setFine(window.matchMedia('(hover: hover) and (pointer: fine)').matches) }, [])

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 180, damping: 18 })
  const sy = useSpring(py, { stiffness: 180, damping: 18 })
  const rotY = useTransform(sx, [0, 1], [-max, max])
  const rotX = useTransform(sy, [0, 1], [max, -max])
  const gx = useTransform(sx, (v) => `${v * 100}%`)
  const gy = useTransform(sy, (v) => `${v * 100}%`)
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,236,210,.35), rgba(255,236,210,0) 55%)`

  // sem mouse: o scroll inclina o cartão
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scrollRotX = useTransform(scrollYProgress, [0, 1], [6, -6])

  const [hover, setHover] = useState(false)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => { px.set(0.5); py.set(0.5); setHover(false) }

  if (reduce) return <div className={className}>{children}</div>

  return (
    <div ref={ref} className={`[perspective:1100px] ${className}`}>
      <motion.div
        onPointerMove={fine ? onMove : undefined}
        onPointerEnter={fine ? () => setHover(true) : undefined}
        onPointerLeave={fine ? reset : undefined}
        style={fine ? { rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' } : { rotateX: scrollRotX }}
        className="relative will-change-transform"
      >
        {children}
        {glare && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light"
            style={{ background: fine ? glareBg : 'linear-gradient(160deg, rgba(255,236,210,.14), transparent 45%)' }}
            animate={{ opacity: fine ? (hover ? 1 : 0) : 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.div>
    </div>
  )
}
