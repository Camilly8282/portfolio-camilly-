import { useEffect, useRef } from 'react'
import { profile } from '../data/profile'

/**
 * Faixa com a frase de impacto: cada palavra "acende" conforme a página rola.
 */
export default function Statement() {
  const ref = useRef(null)
  const words = (profile.statement || '').split(' ')
  const hl = new Set(profile.statementHighlight || [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const spans = [...el.querySelectorAll('.statement__word')]
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      spans.forEach((s) => s.classList.add('is-on'))
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 quando o topo da frase entra pela parte de baixo da tela; 1 quando chega a ~35% do topo
      const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55 + r.height * 0.5)))
      const lit = Math.round(p * spans.length)
      spans.forEach((s, i) => s.classList.toggle('is-on', i < lit))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  if (!words.length) return null

  return (
    <section className="statement" aria-label="Frase de destaque">
      <div className="container">
        <p className="statement__eyebrow">
          <span className="status-dot" /> {profile.tagline}
        </p>
        <p className="statement__text" ref={ref}>
          {words.map((w, i) => (
            <span key={i} className={`statement__word ${hl.has(w) ? 'statement__word--hl' : ''}`}>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
