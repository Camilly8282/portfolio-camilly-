'use client'

/**
 * Efeitos ligados ao scroll para o site inteiro (GSAP ScrollTrigger com scrub; ver DESIGN.md):
 * - [data-depth]: travessia de cena. O conteúdo da sala vem do fundo (escala 0,86, desfoque)
 *   e, ao sair, passa pela câmera (escala 1,08, some), acompanhando o corredor 3D.
 * - [data-par]: parallax sutil das imagens dentro da moldura.
 * - [data-par-row]: colunas de uma linha em velocidades diferentes (parallax em camadas).
 * Entradas e micro-interações ficam com o Framer Motion. Nada disso roda com movimento reduzido.
 */
import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default function SceneFX() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const desktop = window.matchMedia('(min-width: 768px)').matches

      gsap.utils.toArray('[data-depth]').forEach((el) => {
        gsap.set(el, { transformPerspective: 1200, transformOrigin: '50% 30%' })
        gsap.fromTo(el, { scale: 0.86, rotateX: desktop ? 8 : 4, opacity: 0.15, filter: 'blur(8px)' }, {
          scale: 1, rotateX: 0, opacity: 1, filter: 'blur(0px)', ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 40%', scrub: 0.5 },
        })
        if (el.dataset.depth !== 'in') {
          gsap.fromTo(el, { scale: 1, opacity: 1 }, {
            scale: 1.08, opacity: 0, filter: 'blur(6px)', ease: 'none', immediateRender: false,
            scrollTrigger: { trigger: el, start: 'bottom 35%', end: 'bottom top', scrub: 0.5 },
          })
        }
      })

      gsap.utils.toArray('[data-par]').forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      if (desktop) {
        gsap.utils.toArray('[data-par-row]').forEach((row) => {
          const cols = [...row.children]
          cols.forEach((c, i) => {
            gsap.fromTo(c, { y: 30 + i * 25 }, {
              y: -15 - i * 15, ease: 'none',
              scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true },
            })
          })
        })
      }
    })
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => mm.revert()
  }, [])

  return (
    <div
      aria-hidden="true"
      className="film-grain pointer-events-none fixed inset-[-50%] z-[60] opacity-[0.05] mix-blend-overlay"
    />
  )
}
