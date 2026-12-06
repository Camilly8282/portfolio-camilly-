'use client'

/**
 * Efeitos de "vídeo" aplicados ao site inteiro (ver DESIGN.md, seção Transições):
 * - [data-wipe]: a seção entra como um corte de cena — o quadro abre de um recorte arredondado
 *   até a tela inteira, e o conteúdo vem de uma leve escala (0,94 → 1).
 * - [data-split-reveal]: títulos entram letra por letra quando aparecem.
 * - [data-par]: parallax sutil das imagens dentro da moldura.
 * Nada disso roda com movimento reduzido.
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

      // 1. corte de cena entre seções
      gsap.utils.toArray('[data-wipe]').forEach((sec) => {
        gsap.fromTo(
          sec,
          { clipPath: desktop ? 'inset(9% 5% 0% 5% round 32px)' : 'inset(4% 3% 0% 3% round 20px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 15%', scrub: 0.5 },
          },
        )
        const inner = sec.firstElementChild
        if (inner && desktop) {
          gsap.fromTo(inner, { scale: 0.94, transformOrigin: '50% 0%' }, {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: sec, start: 'top bottom', end: 'top 15%', scrub: 0.5 },
          })
        }
      })

      // 2. títulos letra por letra
      gsap.utils.toArray('[data-split-reveal]').forEach((el) => {
        gsap.fromTo(el.querySelectorAll('.split-char'), { yPercent: 115, rotate: 6 }, {
          yPercent: 0,
          rotate: 0,
          duration: 0.8,
          ease: 'expo.out',
          stagger: 0.025,
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
        })
      })

      // 3. parallax sutil nas imagens
      gsap.utils.toArray('[data-par]').forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })

      // 4. linhas da experiência deslizam em ritmos diferentes
      if (desktop) {
        gsap.utils.toArray('[data-par-row]').forEach((row) => {
          const [date, , body] = row.children
          gsap.fromTo([date, body], { y: 40 }, {
            y: -20,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
      }
    })
    // as cenas presas mudam a altura da página: recalcula depois das fontes
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => mm.revert()
  }, [])

  return (
    <div
      aria-hidden="true"
      className="film-grain pointer-events-none fixed inset-[-50%] z-[60] opacity-[0.07] mix-blend-multiply"
    />
  )
}
