'use client'

/**
 * 5 projetos em destaque, cada um com uma composição diferente.
 * Um campo de partículas fica "sticky" atrás da seção e assume a forma do projeto ativo.
 */
import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '@/data/projects'
import { featured } from '@/data/featured'
import { asset } from '@/lib/asset'

const Particles = dynamic(() => import('./Particles'), { ssr: false })

const items = featured.map((f) => ({ ...projects.find((p) => p.id === f.id), ...f }))

/* composições: [classe da imagem, classe do texto, ordem] — md+ apenas; no celular tudo empilha */
const layouts = [
  { img: 'md:col-span-8', txt: 'md:col-span-4 md:pl-4', aspect: 'aspect-[4/3]', imgFirst: true },
  { img: 'md:col-span-7 md:col-start-6', txt: 'md:col-span-4 md:row-start-1', aspect: 'aspect-[5/4]', imgFirst: false },
  { img: 'md:col-span-12', txt: 'md:col-span-12 md:grid md:grid-cols-12 md:gap-6', aspect: 'aspect-[16/9] md:aspect-[21/9]', imgFirst: true, wide: true },
  { img: 'md:col-span-6 md:col-start-2', txt: 'md:col-span-4 md:col-start-8 md:self-end', aspect: 'aspect-[4/5]', imgFirst: true },
  { img: 'md:col-span-7 md:col-start-6', txt: 'md:col-span-5 md:row-start-1', aspect: 'aspect-[4/3]', imgFirst: false },
]

function Visual({ p, aspect }) {
  const img = p.images[0]
  const why = p.confidential
    ? 'Sistema corporativo sem telas públicas. Imagem conceitual, com dados fictícios.'
    : 'Imagem conceitual do projeto, com dados fictícios. Não é um print.'
  return (
    <figure>
      <div className={`relative overflow-hidden bg-margem ${aspect}`}>
        <img
          data-parallax
          src={asset(img.src)}
          alt={img.alt}
          loading="lazy"
          className="absolute inset-x-0 -top-[9%] h-[118%] w-full object-cover"
          style={{ objectPosition: img.cover || 'center' }}
        />
      </div>
      <figcaption className="mt-3 flex items-start gap-2 text-sm text-negro/65">
        <span className="mt-[7px] inline-block h-2 w-2 shrink-0 rounded-full bg-barrento" aria-hidden="true" />
        <span><span className="font-semibold text-negro">Visual conceitual.</span> {why}</span>
      </figcaption>
    </figure>
  )
}

function Text({ p, wide }) {
  const blocks = [
    ['Problema', p.problem],
    ['Solução', p.solution],
    ['Resultado', p.result],
  ]
  return (
    <>
      <div className={wide ? 'md:col-span-5' : ''}>
        <p className="text-negro/65">{[p.origin, p.award].filter(Boolean).join(', ')}</p>
        <h3 className="display mt-2 text-[clamp(2.4rem,5vw,4.75rem)]">{p.title}</h3>
        {p.subtitle && <p className="mt-3 text-lg">{p.subtitle}</p>}
      </div>
      <dl className={`mt-8 space-y-5 ${wide ? 'md:col-span-6 md:col-start-7 md:mt-0' : ''}`}>
        {blocks.map(([k, v]) => (
          <div key={k}>
            <dt className="font-semibold">{k}</dt>
            <dd className={`mt-1 max-w-[56ch] leading-relaxed ${k === 'Resultado' ? 'text-negro' : 'text-negro/80'}`}>{v}</dd>
          </div>
        ))}
        <dd className="pt-1 text-sm text-negro/60">{p.tech.slice(0, 6).join(', ')}</dd>
        {p.repo && (
          <dd>
            <a href={p.repo} target="_blank" rel="noreferrer" className="ulink font-semibold">
              Ver código no GitHub
            </a>
          </dd>
        )}
      </dl>
    </>
  )
}

export default function Featured() {
  const root = useRef(null)
  const field = useRef({ a: items[0].shape, b: items[0].shape, t: 0 })

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-parallax]').forEach((img) => {
        gsap.fromTo(img, { yPercent: -7 }, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
      gsap.utils.toArray('[data-project]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (s) => {
            if (s.isActive) field.current = { a: el.dataset.shape, b: el.dataset.shape, t: 0 }
          },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="projetos" ref={root} aria-labelledby="featured-title" className="relative">
      {/* fundo 3D: fica preso na tela enquanto a seção passa */}
      <div className="pointer-events-none sticky top-0 -mb-[100svh] hidden h-svh md:block">
        <Particles state={field} size={0.032} className="absolute inset-0 opacity-45" camZ={7} />
      </div>

      <div className="wrap section relative">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 id="featured-title" className="display text-[clamp(2.75rem,8vw,8.5rem)] md:col-span-8">
            Projetos em destaque
          </h2>
          <p className="max-w-[44ch] self-end text-lg leading-relaxed text-negro/80 md:col-span-4">
            Cinco projetos, do chão de fábrica ao celular. Para cada um: o problema real, o que eu construí e o que mudou.
          </p>
        </div>

        <div className="mt-[var(--section)] space-y-[clamp(120px,22vh,260px)]">
          {items.map((p, i) => {
            const l = layouts[i]
            return (
              <article key={p.id} data-project data-shape={p.shape} className="grid items-start gap-8 md:grid-cols-12 md:gap-6">
                {l.imgFirst ? (
                  <>
                    <div className={l.img}><Visual p={p} aspect={l.aspect} /></div>
                    <div className={l.txt}><Text p={p} wide={l.wide} /></div>
                  </>
                ) : (
                  <>
                    <div className={`${l.img} md:row-start-1`}><Visual p={p} aspect={l.aspect} /></div>
                    <div className={l.txt}><Text p={p} /></div>
                  </>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
