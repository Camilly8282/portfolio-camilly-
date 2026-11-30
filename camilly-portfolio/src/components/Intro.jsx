import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

/**
 * Tela de entrada: contador 0 → 100, nome surgindo letra por letra
 * e uma cortina que se abre revelando o site.
 * Aparece uma vez por sessão do navegador e é pulada com "reduzir movimento".
 */
const KEY = 'intro-seen'
const DURATION = 1700

function shouldShow() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem(KEY)
  } catch {
    return true
  }
}

export const introWillShow = shouldShow()

export default function Intro() {
  const [visible, setVisible] = useState(introWillShow)
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!visible) {
      document.documentElement.classList.add('is-ready')
      window.dispatchEvent(new Event('intro:done'))
      return
    }
    document.documentElement.classList.add('intro-active')
    let raf
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else {
        setLeaving(true)
        setTimeout(() => {
          document.documentElement.classList.remove('intro-active')
          document.documentElement.classList.add('is-ready')
          window.dispatchEvent(new Event('intro:done'))
        }, 350)
        setTimeout(() => {
          setVisible(false)
          try {
            sessionStorage.setItem(KEY, '1')
          } catch {
            /* armazenamento indisponível: a intro aparece de novo, sem problema */
          }
        }, 1300)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible])

  if (!visible) return null

  const letters = profile.name.split('')

  return (
    <div className={`intro ${leaving ? 'intro--leave' : ''}`} aria-hidden="true">
      <div className="intro__panel intro__panel--top" />
      <div className="intro__panel intro__panel--bottom" />

      <div className="intro__content">
        <div className="intro__mark">CA</div>
        <p className="intro__name">
          {letters.map((ch, i) => (
            <span key={i} style={{ '--d': `${200 + i * 38}ms` }}>
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </p>
        <p className="intro__role">Software Developer · Full Stack · Automation &amp; AI</p>
      </div>

      <div className="intro__progress">
        <span style={{ transform: `scaleX(${count / 100})` }} />
      </div>
      <div className="intro__count">
        {String(count).padStart(3, '0')}
        <small>%</small>
      </div>
    </div>
  )
}
