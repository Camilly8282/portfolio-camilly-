'use client'

/**
 * Cena 4 — Os 15 projetos em grade filtrável.
 * Os blocos têm larguras e proporções diferentes (ritmo editorial, não cards iguais).
 * Clicar abre o resumo num painel (<dialog>), que fecha com Esc, no X ou fora dele.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { projects, CATEGORIES } from '@/data/projects'
import { asset } from '@/lib/asset'
import SplitText from './SplitText'

/* ritmo da grade: [colunas de 12, proporção da imagem] */
const RHYTHM = [
  [7, 'aspect-[16/10]'], [5, 'aspect-[4/5]'],
  [4, 'aspect-[4/3]'], [4, 'aspect-[4/3]'], [4, 'aspect-[4/3]'],
  [5, 'aspect-[4/5]'], [7, 'aspect-[16/10]'],
  [6, 'aspect-[3/2]'], [6, 'aspect-[3/2]'],
]
const SPAN = { 4: 'md:col-span-4', 5: 'md:col-span-5', 6: 'md:col-span-6', 7: 'md:col-span-7' }

function Detail({ p, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    d.showModal()
    window.__lenis?.stop()
    gsap.fromTo(d, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' })
    return () => window.__lenis?.start()
  }, [])
  const img = p.images[0]
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="detail-title"
      className="m-auto max-h-[90svh] w-[min(980px,92vw)] overflow-y-auto bg-areia p-0 text-negro backdrop:bg-negro/70"
    >
      <div className="grid md:grid-cols-2">
        <figure className="bg-margem">
          <img src={asset(img.src)} alt={img.alt} className="aspect-[4/3] h-full w-full object-cover" />
        </figure>
        <div className="p-6 md:p-9">
          <div className="flex items-start justify-between gap-4">
            <p className="text-negro/65">{p.origin}</p>
            <button
              type="button"
              onClick={() => ref.current.close()}
              className="-mr-2 -mt-2 grid h-10 w-10 place-items-center rounded-full text-2xl leading-none hover:bg-negro/10"
              aria-label="Fechar"
            >
              ×
            </button>
          </div>
          <h3 id="detail-title" className="display mt-2 text-[clamp(2rem,3.6vw,3.2rem)]">{p.title}</h3>
          {p.award && <p className="mt-3 font-semibold text-barrento">{p.award}</p>}
          <p className="mt-5 leading-relaxed text-negro/85">{p.summary}</p>
          <p className="mt-5 text-sm text-negro/60">{p.tech.join(', ')}</p>
          <p className="mt-5 text-sm text-negro/60">
            {img.real ? 'Imagem real do projeto.' : 'Visual conceitual, com dados fictícios.'}
            {p.confidential && ' Código e telas não são públicos.'}
          </p>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" className="ulink mt-5 inline-block font-semibold">
              Ver código no GitHub
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default function ProjectIndex() {
  const [cat, setCat] = useState('Todos')
  const [open, setOpen] = useState(null)
  const grid = useRef(null)

  const counts = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c, c === 'Todos' ? projects.length : projects.filter((p) => p.categories.includes(c)).length])),
    [],
  )
  const shown = cat === 'Todos' ? projects : projects.filter((p) => p.categories.includes(cat))

  useEffect(() => {
    if (!grid.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(grid.current.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: 'power3.out' })
  }, [cat])

  return (
    <section id="todos" data-wipe aria-labelledby="index-title" className="section bg-areia">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 id="index-title" data-split-reveal className="display text-[clamp(3rem,10vw,11rem)] md:col-span-8">
            <SplitText text={`Todos os ${projects.length}`} />
          </h2>
          <p className="max-w-[40ch] self-end text-lg leading-relaxed text-negro/75 md:col-span-4">
            Sistemas web, automações, dados, IA e IoT. Filtre por área e abra um projeto para ver o resumo.
          </p>
        </div>

        <div role="group" aria-label="Filtrar por categoria" className="-mx-[var(--gutter)] mt-12 flex gap-2 overflow-x-auto bg-areia px-[var(--gutter)] pb-3 [scrollbar-width:none] md:sticky md:top-0 md:z-40 md:flex-wrap md:overflow-visible md:pt-[76px]">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                cat === c ? 'border-negro bg-negro text-espuma' : 'border-negro/25 hover:border-negro/70'
              }`}
            >
              {c} <span className="tabular-nums opacity-60">{counts[c]}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">{shown.length} projetos em {cat}</p>

        <ul ref={grid} className="mt-8 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12">
          {shown.map((p, i) => {
            const [span, aspect] = RHYTHM[i % RHYTHM.length]
            return (
              <li key={p.id} className={SPAN[span]}>
                <button type="button" onClick={() => setOpen(p)} className="group block w-full text-left" aria-haspopup="dialog">
                  <span className={`relative block overflow-hidden bg-margem ${aspect}`}>
                    <span data-par className="absolute inset-x-0 -top-[8%] block h-[116%]">
                      <img
                        src={asset(p.images[0].src)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                        style={{ objectPosition: p.images[0].cover || 'center' }}
                      />
                    </span>
                    {p.award && (
                      <span className="absolute left-3 top-3 rounded-full bg-negro px-3 py-1 text-xs text-espuma">{p.award.split(' — ')[0]}</span>
                    )}
                  </span>
                  <span className="mt-4 flex items-baseline justify-between gap-4">
                    <span className="font-display text-[clamp(1.35rem,2.1vw,2rem)] font-semibold leading-tight tracking-tight">
                      <span className="ulink">{p.title}</span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-xl transition-transform duration-300 group-hover:rotate-90">+</span>
                  </span>
                  <span className="mt-1 block text-sm text-negro/60">
                    {p.origin}, {p.categories.slice(0, 2).join(' e ').toLowerCase()}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        <p className="mt-14 text-sm text-negro/55">Imagens dos projetos: visuais conceituais com dados fictícios, exceto onde indicado.</p>
      </div>
      {open && <Detail p={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
