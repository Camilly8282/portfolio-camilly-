'use client'

/**
 * Cena 6 — "O que vem junto": o que eu trago além do código.
 * Desktop: a cena fica presa e os quatro painéis passam na horizontal conforme o scroll.
 * Celular / movimento reduzido: os painéis ficam empilhados.
 */
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { traits } from '@/data/profile'
import SplitText from './SplitText'

export default function Traits() {
  const root = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const t = track.current
      gsap.to(t, {
        x: () => -(t.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => { if (bar.current) bar.current.style.transform = `scaleX(${s.progress})` },
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} data-wipe aria-labelledby="traits-title" className="relative bg-barrento text-negro md:h-[380vh]">
      <div className="flex flex-col overflow-hidden py-[var(--section)] md:sticky md:top-0 md:h-svh md:justify-center md:py-0">
        <h2 id="traits-title" data-split-reveal className="wrap display text-[clamp(3rem,9vw,9.5rem)]"><SplitText text="O que vem junto" /></h2>
        <ul ref={track} className="mt-12 flex flex-col gap-12 px-[var(--gutter)] md:mt-16 md:w-max md:flex-row md:gap-0">
          {traits.map((t) => (
            <li key={t.title} className="md:w-[70vw] md:shrink-0 md:pr-[10vw]">
              <p className="font-display text-[clamp(2.4rem,6.4vw,7rem)] font-bold leading-[0.95] tracking-[-0.035em]">{t.title}</p>
              <p className="mt-5 max-w-[40ch] text-lg leading-relaxed md:text-xl">{t.text}</p>
            </li>
          ))}
        </ul>
        <div className="wrap mt-14 hidden md:block" aria-hidden="true">
          <span className="block h-[3px] w-full bg-negro/15">
            <span ref={bar} className="block h-full origin-left scale-x-0 bg-negro" />
          </span>
        </div>
      </div>
    </section>
  )
}
