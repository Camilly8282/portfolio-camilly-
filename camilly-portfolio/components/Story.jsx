'use client'

/**
 * Scroll storytelling: processo → código → resultado.
 * A seção tem 300vh; o conteúdo fica "sticky" e o progresso do scroll faz o morph das partículas.
 */
import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { story } from '@/data/profile'

const Particles = dynamic(() => import('./Particles'), { ssr: false })

export default function Story() {
  const root = useRef(null)
  const field = useRef({ a: 'chaos', b: 'chaos', t: 0 })
  const [step, setStep] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const r = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReduced(r)
    if (r) { field.current = { a: 'grid', b: 'grid', t: 0 }; return }
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress: p }) => {
        // segura um pouco em cada forma antes de mudar
        const ease = (x) => gsap.parseEase('power2.inOut')(Math.min(1, Math.max(0, x)))
        if (p < 0.5) field.current = { a: 'chaos', b: 'grid', t: ease((p - 0.12) / 0.3) }
        else field.current = { a: 'grid', b: 'flow', t: ease((p - 0.55) / 0.3) }
        setStep(p < 0.36 ? 0 : p < 0.7 ? 1 : 2)
      },
    })
    return () => st.kill()
  }, [])

  return (
    <section
      ref={root}
      aria-labelledby="story-title"
      data-wipe
      className={`relative bg-negro text-espuma ${reduced ? '' : 'h-[300vh]'}`}
    >
      <div className={`${reduced ? 'relative py-[var(--section)]' : 'sticky top-0 h-svh'} overflow-hidden`}>
        <Particles
          state={field}
          colors={['#f4f1ec', '#d9b48c']}
          size={0.035}
          className="absolute inset-0 opacity-80"
        />
        <div className="wrap relative flex h-full flex-col justify-between py-24 md:py-28">
          <h2 id="story-title" className="max-w-[28ch] text-lg text-espuma/70">
            Do processo ao código, e de volta ao resultado.
          </h2>

          <ol className={reduced ? 'mt-12 grid gap-12 md:grid-cols-3' : 'relative min-h-[46svh] md:min-h-[40svh]'}>
            {story.map((s, i) => {
              const active = reduced || i === step
              return (
                <li
                  key={s.key}
                  className={
                    reduced
                      ? ''
                      : `absolute inset-x-0 bottom-0 transition-all duration-700 ease-[var(--ease-out-expo)] ${
                          active ? 'translate-y-0 opacity-100' : i < step ? '-translate-y-10 opacity-0' : 'translate-y-10 opacity-0'
                        }`
                  }
                  aria-current={active && !reduced ? 'step' : undefined}
                >
                  <p className="mb-3 text-barrento-claro tabular-nums">{i + 1} de 3</p>
                  <p className={`display ${reduced ? 'text-[clamp(3rem,6vw,6rem)]' : 'text-[clamp(3.5rem,13vw,13rem)]'}`}>{s.title}</p>
                  <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-espuma/85 md:text-xl">{s.text}</p>
                </li>
              )
            })}
          </ol>

          {!reduced && (
            <div className="mt-8 flex gap-2" aria-hidden="true">
              {story.map((s, i) => (
                <span key={s.key} className="h-[3px] flex-1 overflow-hidden bg-espuma/15">
                  <span
                    className="block h-full origin-left bg-barrento-claro transition-transform duration-500"
                    style={{ transform: `scaleX(${i <= step ? 1 : 0})` }}
                  />
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
