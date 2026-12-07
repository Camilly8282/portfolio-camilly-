'use client'

/**
 * Sala 1 — Projetos em destaque, como cases para recrutadores:
 * título, problema (1 frase), meu papel, resultado (1 frase) e selos de stack, nessa ordem. Cada projeto é uma cena de tela cheia (desktop):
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
import Magnetic from './fx/Magnetic'
import { projects } from '@/data/projects'
import { featured } from '@/data/featured'
import { asset } from '@/lib/asset'

const items = featured.map((f) => ({ ...projects.find((p) => p.id === f.id), ...f }))

/* selos de stack: legíveis no celular, quebram linha */
export function StackBadges({ tech, size = 'md' }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
      {tech.map((t) => (
        <li
          key={t}
          className={`rounded-full border border-barrento-claro/40 bg-barrento-claro/10 font-medium text-espuma ${
            size === 'sm' ? 'px-2.5 py-1 text-[0.78rem]' : 'px-3 py-1.5 text-sm'
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  )
}

/* selo sobre a imagem: deixa claro o que é real e o que é representação */
export function ConceptTag({ p, className = '' }) {
  const real = p?.id === 'rio-seguro'
  const text = real
    ? 'Tela e protótipo reais'
    : `Mockup conceitual, dados fictícios${p?.confidential ? ', sem telas públicas' : ''}`
  return (
    <span className={`absolute left-3 top-3 z-20 rounded-full bg-[#120e0b]/85 px-3 py-1 text-xs text-espuma/85 backdrop-blur ${className}`}>
      {text}
    </span>
  )
}

function Scene({ p, index }) {
  return (
    <article data-scene className="relative md:h-[240vh]">
      <div data-stage className="relative flex flex-col bg-[#120e0b]/50 py-16 text-espuma md:sticky md:top-0 md:h-svh md:py-0">
        <div className="wrap flex flex-1 flex-col md:grid md:grid-cols-12 md:items-center md:gap-10 md:pb-10 md:pt-20">
          {/* imagem conceitual 3D */}
          <figure className="md:col-span-6 lg:col-span-7">
            <TiltCard max={7}>
              <div data-frame className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-espuma/5 [clip-path:inset(0%)]">
                <img
                  data-img
                  src={asset(p.cover)}
                  alt={`Mockup conceitual das telas do projeto ${p.title}`}
                  width={1600}
                  height={1200}
                  loading="lazy"
                  className="absolute inset-x-0 -top-[5%] h-[110%] w-full object-cover"
                />
                <ConceptTag p={p} />
              </div>
            </TiltCard>
          </figure>

          {/* o case, na ordem que o recrutador lê */}
          <motion.div
            className="mt-8 md:col-span-6 md:mt-0 lg:col-span-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p data-reveal className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-espuma/65">
              <span className="tabular-nums text-barrento-claro">{index + 1} de {items.length}</span>
              <span>{p.origin}</span>
              {p.award && <span className="rounded-full bg-barrento-claro px-3 py-1 font-semibold text-negro">{p.award.replace(' — ', ', ')}</span>}
            </p>
            <h3 className="display mt-4 text-[clamp(2.4rem,4.6vw,4.8rem)]">
              <SplitText text={p.title} />
            </h3>

            <dl className="mt-7 space-y-5">
              <div data-reveal>
                <dt className="text-sm text-espuma/60">Problema</dt>
                <dd className="mt-1 max-w-[46ch] text-[1.05rem] leading-relaxed">{p.problem}</dd>
              </div>
              <div data-reveal>
                <dt className="text-sm text-espuma/60">Meu papel</dt>
                <dd className="mt-1 max-w-[46ch] text-[1.05rem] leading-relaxed">{p.role}</dd>
              </div>
              <div data-reveal className="border-l-2 border-barrento-claro pl-4">
                <dt className="text-sm text-barrento-claro">Resultado</dt>
                <dd className="mt-1 max-w-[46ch] font-display text-[1.25rem] font-semibold leading-snug tracking-tight">{p.result}</dd>
              </div>
            </dl>

            <div data-reveal className="mt-6">
              <StackBadges tech={p.tech} />
            </div>
            {p.repo && (
              <div data-reveal className="mt-6">
                <Magnetic strength={8}>
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-espuma px-5 py-3 font-semibold text-negro transition-colors duration-300 hover:bg-barrento-claro"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" /></svg>
                    Ver código no GitHub
                  </a>
                </Magnetic>
              </div>
            )}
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
          Cinco cases, do mais forte para o menos forte. Para cada um: o problema, o meu papel, o resultado e a stack usada.
        </p>
      </div>
      {items.map((p, i) => (
        <Scene key={p.id} p={p} index={i} />
      ))}
    </section>
  )
}
