'use client'

/**
 * Ajusta o tamanho da fonte para que a linha mais larga ocupe exatamente a largura disponível.
 * Usado no nome do hero e do loader, para nunca cortar na borda (inclusive no celular).
 * maxHeightRatio: limite pela altura da tela (fração do innerHeight por linha).
 */
import { useEffect } from 'react'

export function useFitText(ref, { maxHeightRatio = 0.3, min = 40, slack = 2 } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const lines = () => [...el.querySelectorAll('[data-fit-line]')]
    const fit = () => {
      el.style.fontSize = '100px'
      const widest = Math.max(...lines().map((c) => c.getBoundingClientRect().width), 1)
      const cs = getComputedStyle(el)
      const avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - slack
      const byWidth = (100 * avail) / widest
      const byHeight = (window.innerHeight * maxHeightRatio) / 0.82
      el.style.fontSize = `${Math.max(min, Math.min(byWidth, byHeight))}px`
    }
    fit()
    document.fonts?.load('760 100px "Bricolage Grotesque Variable"').then(fit).catch(() => {})
    document.fonts?.ready.then(fit)
    let last = ''
    const ro = new ResizeObserver(() => {
      const key = `${el.clientWidth}|${lines().map((c) => Math.round(c.getBoundingClientRect().width)).join()}`
      if (key !== last) { fit(); last = `${el.clientWidth}|${lines().map((c) => Math.round(c.getBoundingClientRect().width)).join()}` }
    })
    ro.observe(el)
    lines().forEach((c) => ro.observe(c))
    window.addEventListener('resize', fit)
    return () => { ro.disconnect(); window.removeEventListener('resize', fit) }
  }, [ref, maxHeightRatio, min, slack])
}
