'use client'

/**
 * Sala 4 — "O que vem junto": o que eu trago além do código.
 * Revelação com o mouse: uma lanterna revela o circuito por trás. O texto fica sempre legível (por cima, com contraste AA).
 * Desktop: a cena fica presa e os quatro painéis passam na horizontal conforme o scroll.
 * Celular / movimento reduzido: os painéis ficam empilhados.
 */
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { traits } from '@/data/profile'
import MotionSplit from './fx/MotionSplit'
import Spotlight from './fx/Spotlight'
import CircuitArt from './CircuitArt'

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
    <section id="junto" data-room="4" ref={root} aria-labelledby="traits-title" className="relative md:h-[380vh]">
      <div data-depth="in" className="relative overflow-hidden md:sticky md:top-0 md:h-svh">
        {/* circuito sempre visível bem fraco; a lanterna revela a versão acesa */}
        <div className="pointer-events-none absolute inset-0"><CircuitArt opacity={0.1} /></div>
        <Spotlight className="flex h-full flex-col py-[var(--section)] md:justify-center md:py-0" size={260} reveal={<CircuitArt glow opacity={0.9} />}>
          <h2 id="traits-title" className="wrap display text-[clamp(3rem,9vw,9.5rem)]"><MotionSplit text="O que vem junto" /></h2>
          <ul ref={track} className="mt-12 flex flex-col gap-12 px-[var(--gutter)] md:mt-16 md:w-max md:flex-row md:gap-0">
            {traits.map((t) => (
              <li key={t.title} className="md:w-[70vw] md:shrink-0 md:pr-[10vw]">
                <p className="font-display text-[clamp(2.4rem,6.4vw,7rem)] font-bold leading-[0.95] tracking-[-0.035em] [text-shadow:0_2px_24px_rgba(18,14,11,.9)]">{t.title}</p>
                <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-espuma/90 [text-shadow:0_1px_12px_rgba(18,14,11,.95)] md:text-xl">{t.text}</p>
              </li>
            ))}
          </ul>
          <div className="wrap mt-14 hidden md:block" aria-hidden="true">
            <span className="block h-[2px] w-full bg-espuma/15">
              <span ref={bar} className="block h-full origin-left scale-x-0 bg-barrento-claro" />
            </span>
          </div>
        </Spotlight>
      </div>
    </section>
  )
}
