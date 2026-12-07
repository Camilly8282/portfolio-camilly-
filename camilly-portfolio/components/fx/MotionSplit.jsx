'use client'

/**
 * Texto que entra letra por letra (Framer Motion).
 * - Sem `play`: anima quando aparece na tela (whileInView, uma vez).
 * - Com `play` (boolean): anima quando play vira true (ex.: fim do loader).
 * Leitores de tela leem o texto inteiro (aria-label); as letras ficam ocultas para eles.
 */
import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { useReduced } from './useReduced'

const container = (stagger, delay) => ({ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } })
const charV = (instant) => ({
  hidden: { y: '115%', rotate: 7 },
  show: { y: '0%', rotate: 0, transition: instant ? { duration: 0 } : { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
})

export default function MotionSplit({ text, className = '', play, stagger = 0.025, delay = 0, as = 'span', amount = 0.6 }) {
  const reduce = useReduced()
  const Tag = motion[as]
  const words = text.split(' ')
  const char = charV(reduce)
  const anim = reduce
    ? { initial: 'hidden', animate: 'show' }
    : play === undefined
      ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount } }
      : { initial: 'hidden', animate: play ? 'show' : 'hidden' }
  return (
    <Tag className={className} aria-label={text} variants={reduce ? container(0, 0) : container(stagger, delay)} {...anim}>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span className="split-word" aria-hidden="true">
            <span className="split-mask">
              {[...w].map((ch, ci) => (
                <motion.span key={ci} className="split-char" variants={char}>
                  {ch}
                </motion.span>
              ))}
            </span>
          </span>
          {wi < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}
