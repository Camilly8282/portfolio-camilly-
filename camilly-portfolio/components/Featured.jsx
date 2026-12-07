'use client'

/**
 * Sala 1 — Projetos em destaque. Cada projeto é uma cena de tela cheia (desktop):
 * a cena fica presa, a imagem conceitual "abre" de um recorte pequeno até o quadro inteiro,
 * o título sobe letra por letra e Problema / Solução / Resultado entram em sequência.
 * A imagem tem tilt 3D com brilho que segue o mouse (no celular, o tilt segue o scroll).
 * No celular e com movimento reduzido, os projetos ficam empilhados, sem prender a tela.
 */
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitText from './SplitText'
import { motion } from 'framer-motion'
import MotionSplit from './fx/MotionSplit'
import TiltCard from './fx/TiltCard'
import { projects } from '@/data/projects'
import { featured } from '@/data/featured'
import { asset } from '@/lib/asset'

const items = featured.map((f) => ({ ...projects.find((p) => p.id === f.id), ...f }))

function Scene({ p, index }) {
  const img = p.images[0]
  const why = p.confidential ? 'Sistema corporativo sem telas públicas.' : 'Não é um print do projeto.'
  return (
    <article data-scene className="relative md:h-[240vh]">
      <div data-stage className="relative flex flex-col bg-[#120e0b]/50 py-16 text-espuma md:sticky md:top-0 md:h-svh md:py-0">
        <div className="wrap flex flex-1 flex-col md:grid md:grid-cols-12 md:items-center md:gap-8 md:pt-20 md:pb-10">
          {/* imagem conceitual */}
          <figure className="md:col-span-7">
            <TiltCard max={8}>
            <div data-frame className="relative aspect-[16/10] overflow-hidden bg-espuma/5 [clip-path:inset(0%)]">
              <img
                data-img
                src={asset(img.src)}
                alt={img.alt}
                loading="lazy"
                className="absolute inset-x-0 -top-[5%] h-[110%] w-full object-cover"
                style={{ objectPosition: img.cover || 'center' }}
              />
            </div>
            </TiltCard>
            <figcaption data-reveal className="mt-3 flex items-start gap-2 text-sm text-espuma/60">
              <span className="mt-[7px] inline-block h-2 w-2 shrink-0 rounded-full bg-barrento-claro" aria-hidden="true" />
              <span>
                <span className="font-semibold text-espuma">Visual conceitual</span>, com dados fictícios. {why}
              </span>
            </figcaption>
          </figure>

          {/* texto */}
          <motion.div
            className="mt-10 md:col-span-5 md:mt-0"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p data-reveal className="text-barrento-claro tabular-nums">
              {index + 1} de {items.length}
              <span className="text-espuma/60"> / {[p.origin, p.award].filter(Boolean).join(', ')}</span>
            </p>
            <h3 className="display mt-3 text-[clamp(2.6rem,5.4vw,5.6rem)]">
              <SplitText text={p.title} />
            </h3>
            <dl className="mt-8 space-y-4">
              {[
                ['Problema', p.problem],
                ['Solução', p.solution],
                ['Resultado', p.result],
              ].map(([k, v]) => (
                <div key={k} data-reveal>
                  <dt className={`font-semibold ${k === 'Resultado' ? 'text-barrento-claro' : ''}`}>{k}</dt>
                  <dd className="mt-1 max-w-[52ch] text-[0.98rem] leading-relaxed text-espuma/80">{v}</dd>
                </div>
              ))}
            </dl>
            <p data-reveal className="mt-5 text-sm text-espuma/55">
              {p.tech.slice(0, 6).join(', ')}
              {p.repo && (
                <>
                  {'  '}
                  <a href={p.repo} target="_blank" rel="noreferrer" className="ulink ml-3 font-semibold text-espuma">
                    Ver código no GitHub
                  </a>
                </>
              )}
            </p>
          </motion.div>
        </div>
      </div>
    </article>
  )
}

export default function Featured() {
  const root = useRef(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-scene]', root.current).forEach((scene) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: scene, start: 'top top', end: '55% top', scrub: 0.7 },
        })
        tl.fromTo(scene.querySelector('[data-frame]'), { clipPath: 'inset(26% 32% 26% 32%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 1 }, 0)
          .fromTo(scene.querySelector('[data-img]'), { scale: 1.35 }, { scale: 1, ease: 'power2.out', duration: 1 }, 0)
          .fromTo(scene.querySelectorAll('.split-char'), { yPercent: 110 }, { yPercent: 0, stagger: 0.012, ease: 'power3.out', duration: 0.5 }, 0.25)
          .fromTo(scene.querySelectorAll('[data-reveal]'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.08, ease: 'power3.out', duration: 0.4 }, 0.5)
        // parallax sutil: a imagem continua deslizando dentro do quadro durante a cena
        gsap.fromTo(scene.querySelector('[data-img]'), { yPercent: -4 }, {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom top', scrub: true },
        })
        // a cena anterior escurece quando a próxima chega
        gsap.to(scene.querySelector('[data-stage]'), {
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: { trigger: scene, start: '78% top', end: 'bottom top', scrub: true },
        })
      })
    })
    // celular: sem cena presa; a entrada do texto fica com o Framer Motion (whileInView)
    return () => mm.revert()
  }, [])

  return (
    <section id="projetos" data-room="1" ref={root} aria-labelledby="featured-title" className="relative text-espuma">
      <div data-depth className="wrap section grid gap-6 md:grid-cols-12">
        <h2 id="featured-title" className="display text-[clamp(3rem,10vw,11rem)] md:col-span-9">
          <MotionSplit text="Projetos em destaque" />
        </h2>
        <p className="max-w-[40ch] self-end text-lg leading-relaxed text-espuma/75 md:col-span-3">
          Cinco projetos, do chão de fábrica ao celular. Para cada um: o problema real, o que eu construí e o que mudou.
        </p>
      </div>
      {items.map((p, i) => (
        <Scene key={p.id} p={p} index={i} />
      ))}
    </section>
  )
}
