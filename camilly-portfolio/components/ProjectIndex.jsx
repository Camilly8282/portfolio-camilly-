'use client'

/**
 * Sala 2 — Os 15 projetos em grade filtrável, no mesmo padrão dos cases em versão compacta:
 * imagem conceitual, título, 1 frase de impacto, selos de stack e botão do GitHub quando há repositório público.
 * Blocos com larguras e proporções diferentes (ritmo editorial, não cards iguais), imagens com tilt e brilho.
 * O filtro reorganiza a grade com animação de layout (Framer Motion).
 * Clicar abre o resumo num painel (<dialog>), que fecha com Esc, no X ou clicando fora.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useReduced } from './fx/useReduced'
import { projects, CATEGORIES } from '@/data/projects'
import { asset } from '@/lib/asset'
import MotionSplit from './fx/MotionSplit'
import TiltCard from './fx/TiltCard'
import Magnetic from './fx/Magnetic'
import { StackBadges, ConceptTag } from './Featured'

/* ritmo da grade: [colunas de 12, proporção da imagem] */
const RHYTHM = [
  [7, 'aspect-[16/10]'], [5, 'aspect-[4/3]'],
  [4, 'aspect-[4/3]'], [4, 'aspect-[4/3]'], [4, 'aspect-[4/3]'],
  [5, 'aspect-[4/3]'], [7, 'aspect-[16/10]'],
  [6, 'aspect-[16/10]'], [6, 'aspect-[16/10]'],
]
const SPAN = { 4: 'md:col-span-4', 5: 'md:col-span-5', 6: 'md:col-span-6', 7: 'md:col-span-7' }
const ease = [0.16, 1, 0.3, 1]

function Detail({ p, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    d.showModal()
    window.__lenis?.stop()
    return () => window.__lenis?.start()
  }, [])
  const real = p.images.find((i) => i.real)
  const img = real || { src: p.cover, alt: `Mockup conceitual das telas do projeto ${p.title}` }
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="detail-title"
      className="m-auto max-h-[90svh] w-[min(980px,92vw)] overflow-visible bg-transparent p-0 text-espuma backdrop:bg-[#120e0b]/80 backdrop:backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease }}
        className="grid max-h-[90svh] overflow-y-auto border border-espuma/10 bg-[#120e0b] md:grid-cols-2"
      >
        <figure className="relative bg-espuma/5">
          <img src={asset(img.src)} alt={img.alt} className="aspect-[4/3] h-full w-full object-cover" />
          {!real && <ConceptTag p={p} />}
        </figure>
        <div className="p-6 md:p-9">
          <div className="flex items-start justify-between gap-4">
            <p className="text-barrento-claro">{p.origin}</p>
            <button
              type="button"
              onClick={() => ref.current.close()}
              className="-mr-2 -mt-2 grid h-10 w-10 place-items-center rounded-full text-2xl leading-none hover:bg-espuma/10"
              aria-label="Fechar"
            >
              ×
            </button>
          </div>
          <h3 id="detail-title" className="display mt-2 text-[clamp(2rem,3.6vw,3.2rem)]">{p.title}</h3>
          {p.award && <p className="mt-3 font-semibold text-barrento-claro">{p.award}</p>}
          <p className="mt-5 leading-relaxed text-espuma/85">{p.summary}</p>
          <div className="mt-5"><StackBadges tech={p.tech} size="sm" /></div>
          <p className="mt-5 text-sm text-espuma/60">
            {real ? 'Imagem real do projeto.' : 'Imagem: mockup conceitual com dados fictícios, não é captura de tela.'}
            {p.confidential && ' Código e telas não são públicos.'}
          </p>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" className="ulink mt-5 inline-block font-semibold">
              Ver código no GitHub
            </a>
          )}
        </div>
      </motion.div>
    </dialog>
  )
}

export default function ProjectIndex() {
  const [cat, setCat] = useState('Todos')
  const [open, setOpen] = useState(null)
  const reduce = useReduced()

  const counts = useMemo(
    () => Object.fromEntries(CATEGORIES.map((c) => [c, c === 'Todos' ? projects.length : projects.filter((p) => p.categories.includes(c)).length])),
    [],
  )
  const shown = cat === 'Todos' ? projects : projects.filter((p) => p.categories.includes(cat))

  return (
    <section id="todos" data-room="2" aria-labelledby="index-title" className="section relative">
      <div className="wrap">
        <div data-depth="in" className="grid gap-6 md:grid-cols-12">
          <h2 id="index-title" className="display text-[clamp(3rem,10vw,11rem)] md:col-span-8">
            <MotionSplit text={`Todos os ${projects.length}`} />
          </h2>
          <p className="max-w-[40ch] self-end text-lg leading-relaxed text-espuma/80 md:col-span-4">
            Sistemas web, automações, dados, IA e IoT. Filtre por área e abra um projeto para ver o resumo.
          </p>
        </div>

        <LayoutGroup>
          <div
            role="group"
            aria-label="Filtrar por categoria"
            className="-mx-[var(--gutter)] mt-12 flex gap-2 overflow-x-auto px-[var(--gutter)] pb-3 [scrollbar-width:none] md:sticky md:top-0 md:z-30 md:flex-wrap md:overflow-visible md:bg-[#120e0b]/85 md:pt-[76px] md:backdrop-blur"
          >
            {CATEGORIES.map((c) => (
              <Magnetic key={c} strength={6} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => setCat(c)}
                  className={`relative rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                    cat === c ? 'border-barrento-claro text-negro' : 'border-espuma/25 text-espuma hover:border-espuma/70'
                  }`}
                >
                  {cat === c && (
                    <motion.span layoutId="pill" className="absolute inset-0 -z-0 rounded-full bg-barrento-claro" transition={{ duration: 0.4, ease }} />
                  )}
                  <span className="relative">{c} <span className="tabular-nums opacity-60">{counts[c]}</span></span>
                </button>
              </Magnetic>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{shown.length} projetos em {cat}</p>

          <motion.ul layout={!reduce} className="mt-8 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((p, i) => {
                const [span, aspect] = RHYTHM[i % RHYTHM.length]
                return (
                  <motion.li
                    key={p.id}
                    layout={!reduce}
                    className={SPAN[span]}
                    initial={{ opacity: 0, y: 30, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <button type="button" onClick={() => setOpen(p)} className="group block w-full text-left" aria-haspopup="dialog" aria-label={`Ver resumo: ${p.title}`}>
                      <TiltCard max={7}>
                        <span className={`relative block overflow-hidden rounded-[6px] bg-espuma/5 ${aspect}`}>
                          <span data-par className="absolute inset-x-0 -top-[8%] block h-[116%]">
                            <img
                              src={asset(p.cover)}
                              alt=""
                              width={1600}
                              height={1200}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                            />
                          </span>
                          <ConceptTag p={p} className="!text-[0.7rem]" />
                          {p.award && (
                            <span className="absolute bottom-3 left-3 z-20 rounded-full bg-barrento-claro px-3 py-1 text-xs font-semibold text-negro">{p.award.split(' — ')[0]}</span>
                          )}
                        </span>
                      </TiltCard>
                      <span className="mt-4 flex items-baseline justify-between gap-4">
                        <span className="font-display text-[clamp(1.35rem,2.1vw,2rem)] font-semibold leading-tight tracking-tight">
                          <span className="ulink">{p.title}</span>
                        </span>
                        <span aria-hidden="true" className="shrink-0 text-xl transition-transform duration-300 group-hover:rotate-90">+</span>
                      </span>
                      <span className="mt-1 block text-sm text-espuma/60">{p.origin}</span>
                    </button>
                    <p className="mt-3 max-w-[60ch] leading-relaxed text-espuma/85">{p.impact}</p>
                    <div className="mt-4"><StackBadges tech={p.tech} size="sm" /></div>
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-espuma px-4 py-2 text-sm font-semibold text-negro transition-colors duration-300 hover:bg-barrento-claro"
                      >
                        Ver código no GitHub
                      </a>
                    )}
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
        <p className="mt-14 text-sm text-espuma/60">Imagens dos projetos: mockups conceituais com dados fictícios, criados para este portfólio. Não são capturas de tela; os sistemas corporativos não têm telas públicas. No Rio Seguro, a tela e o protótipo são reais.</p>
      </div>
      {open && <Detail p={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
