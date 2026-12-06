'use client'

/** Índice com os 15 projetos: filtro por categoria, linha que expande ao clicar e prévia que segue o cursor (desktop). */
import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { projects, CATEGORIES } from '@/data/projects'
import { asset } from '@/lib/asset'

function Row({ p, open, onToggle, onHover }) {
  const body = useRef(null)
  useEffect(() => {
    const el = body.current
    if (!el) return
    gsap.to(el, { height: open ? 'auto' : 0, opacity: open ? 1 : 0, duration: 0.45, ease: 'power3.out' })
  }, [open])

  const id = `proj-${p.id}`
  return (
    <li className="border-t border-espuma/15" onMouseEnter={() => onHover(p)} onMouseLeave={() => onHover(null)}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 text-left md:grid-cols-12 md:py-6"
        >
          <span className="font-display text-[clamp(1.5rem,3vw,2.6rem)] font-semibold leading-tight tracking-tight transition-colors duration-300 group-hover:text-barrento-claro md:col-span-6">
            {p.title}
          </span>
          <span className="col-start-1 text-sm text-espuma/60 md:col-span-3 md:col-start-7 md:text-base">
            {p.origin}
          </span>
          <span className="hidden text-sm text-espuma/60 md:col-span-2 md:block">{p.categories.slice(0, 2).join(', ')}</span>
          <span
            aria-hidden="true"
            className={`col-start-2 row-span-2 row-start-1 self-center text-2xl transition-transform duration-400 md:col-span-1 md:col-start-12 md:row-span-1 md:justify-self-end ${open ? 'rotate-45' : ''}`}
          >
            +
          </span>
        </button>
      </h3>
      <div id={id} ref={body} className="h-0 overflow-hidden opacity-0" role="region" aria-label={p.title}>
        <div className="grid gap-6 pb-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <img src={asset(p.images[0].src)} alt={p.images[0].alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <p className="mt-2 text-sm text-espuma/55">
              {p.images[0].real ? 'Imagem real do projeto.' : 'Visual conceitual, com dados fictícios.'}
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-6">
            {p.award && <p className="mb-3 font-semibold text-barrento-claro">{p.award}</p>}
            <p className="max-w-[60ch] text-lg leading-relaxed text-espuma/85">{p.summary}</p>
            <p className="mt-5 text-sm text-espuma/60">{p.tech.join(', ')}</p>
            {p.confidential && <p className="mt-3 text-sm text-espuma/60">Código e telas não são públicos.</p>}
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noreferrer" className="ulink mt-5 inline-block font-semibold">
                Ver código no GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

export default function ProjectIndex() {
  const [cat, setCat] = useState('Todos')
  const [open, setOpen] = useState(null)
  const [hover, setHover] = useState(null)
  const list = useRef(null)
  const preview = useRef(null)

  const counts = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c, c === 'Todos' ? projects.length : projects.filter((p) => p.categories.includes(c)).length])),
    [],
  )
  const shown = cat === 'Todos' ? projects : projects.filter((p) => p.categories.includes(cat))

  useEffect(() => {
    if (!list.current) return
    gsap.fromTo(list.current.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.025, ease: 'power2.out' })
  }, [cat])

  // prévia seguindo o cursor (só com mouse)
  useEffect(() => {
    const el = preview.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
    const move = (e) => { xTo(e.clientX + 24); yTo(e.clientY - 110) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  const showPreview = hover && hover.id !== open

  return (
    <section id="todos" aria-labelledby="index-title" className="section relative bg-negro text-espuma">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 id="index-title" className="display text-[clamp(2.75rem,8vw,8.5rem)] md:col-span-7">
            Todos os {projects.length} projetos
          </h2>
          <p className="max-w-[44ch] self-end text-lg leading-relaxed text-espuma/75 md:col-span-4 md:col-start-9">
            Sistemas web, automações, dados, IA e IoT. Clique em um projeto para ver o resumo.
          </p>
        </div>

        <div role="group" aria-label="Filtrar por categoria" className="mt-14 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => { setCat(c); setOpen(null) }}
              className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                cat === c ? 'border-barrento-claro bg-barrento-claro text-negro' : 'border-espuma/25 hover:border-espuma/70'
              }`}
            >
              {c} <span className="tabular-nums opacity-60">{counts[c]}</span>
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">{shown.length} projetos em {cat}</p>
        <ul ref={list} className="mt-10 border-b border-espuma/15">
          {shown.map((p) => (
            <Row key={p.id} p={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} onHover={setHover} />
          ))}
        </ul>
      </div>

      <div
        ref={preview}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden w-[280px] overflow-hidden transition-[opacity,scale] duration-300 md:block ${
          showPreview ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
        }`}
      >
        {hover && <img src={asset(hover.images[0].src)} alt="" className="aspect-[4/3] w-full object-cover" />}
      </div>
    </section>
  )
}
