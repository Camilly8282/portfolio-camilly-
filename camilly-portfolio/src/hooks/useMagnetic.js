import { useEffect } from 'react'

/**
 * Botões magnéticos: elementos com [data-magnetic] são "puxados" na direção do cursor.
 * Desligado em telas de toque e com "reduzir movimento".
 */
export function useMagnetic() {
  useEffect(() => {
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const els = [...document.querySelectorAll('[data-magnetic]')]
    const handlers = els.map((el) => {
      const strength = Number(el.dataset.magnetic) || 0.3
      const move = (e) => {
        const r = el.getBoundingClientRect()
        const x = e.clientX - (r.left + r.width / 2)
        const y = e.clientY - (r.top + r.height / 2)
        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
      }
      const leave = () => {
        el.style.transform = ''
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    })
    return () => handlers.forEach((off) => off())
  }, [])
}
