'use client'

/**
 * Abertura em formato de filme (inspirada nos sites "scroll que roda como vídeo"):
 * uma placa ESP32 em 3D fica no centro da tela, presa, enquanto o scroll avança a "linha do tempo".
 * Os textos entram e saem por cima do objeto, e etiquetas com linhas finas apontam para as partes da placa.
 *
 * Cenas (progresso do scroll):
 *   hero 0–.13 · processo .17–.34 · código .38–.56 · resultado .6–.76 · destaques .8–1
 */
import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitText from './SplitText'
import { profile, story } from '@/data/profile'
import { asset } from '@/lib/asset'

const Board3D = dynamic(() => import('./Board3D'), { ssr: false })

/* etiquetas: em qual cena aparecem e de que lado ficam */
const CALLOUTS = [
  { id: 'chip', text: 'ESP32: processamento, Wi-Fi e Bluetooth', show: [0.2, 0.33], dx: 150, dy: -90 },
  { id: 'usb', text: 'USB: por onde o código entra na placa', show: [0.4, 0.55], dx: -150, dy: -70 },
  { id: 'pins', text: 'Pinos: onde ligo os sensores do WAVE e do Rio Seguro', show: [0.21, 0.33], dx: 170, dy: 30, desktopOnly: true },
  { id: 'antenna', text: 'Antena: dados em tempo real para o Firebase', show: [0.6, 0.76], dx: 140, dy: -60 },
]

const HIGHLIGHTS = [
  ['Medalha Diamante', 'Festival Reinvent LG, com o Parts Collection System'],
  ['2º lugar', 'Semana de Engenharia 2025, com o WAVE'],
  ['2º lugar', 'Semana de Engenharia 2024, com o CAIÇA'],
  ['15 projetos', 'entregues em mais de 2 anos, entre TOTVS, LG e Grupo Alemã'],
]

function Callouts({ anchors }) {
  const refs = useRef({})
  useEffect(() => {
    anchors.current.tick = () => {
      const a = anchors.current
      const wide = window.innerWidth >= 768
      CALLOUTS.forEach((c) => {
        const el = refs.current[c.id]
        const pt = a[c.id]
        if (!el || !pt) return
        const on = a.p > c.show[0] && a.p < c.show[1] && pt.front && (wide || !c.desktopOnly)
        const fade = Math.min(1, (a.p - c.show[0]) / 0.03, (c.show[1] - a.p) / 0.03)
        el.style.opacity = on ? String(Math.max(0, fade)) : '0'
        const dx = wide ? c.dx : c.dx * 0.45
        const dy = wide ? c.dy : c.dy * 0.6
        el.style.transform = `translate(${pt.x}px, ${pt.y}px)`
        const line = el.querySelector('[data-line]')
        const len = Math.hypot(dx, dy)
        line.style.width = `${len}px`
        line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`
        // mantém a etiqueta dentro da tela
        const lab = el.querySelector('[data-label]')
        const w = lab.offsetWidth
        let lx = pt.x + dx + (dx < 0 ? -w : 0)
        lx = Math.max(12, Math.min(window.innerWidth - w - 12, lx))
        const ly = Math.max(80, Math.min(window.innerHeight * (wide ? 0.62 : 0.45), pt.y + dy))
        lab.style.transform = `translate(${lx - pt.x}px, ${ly - pt.y}px) translate(0, -50%)`
      })
    }
    return () => { anchors.current.tick = null }
  }, [anchors])

  return (
    <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
      {CALLOUTS.map((c) => (
        <div key={c.id} ref={(el) => (refs.current[c.id] = el)} className="absolute left-0 top-0 opacity-0 will-change-transform">
          <span className="absolute -left-[5px] -top-[5px] h-[10px] w-[10px] rounded-full border border-barrento-claro bg-negro" />
          <span data-line className="absolute left-0 top-0 h-px origin-left bg-barrento-claro/70" />
          <span data-label className="absolute left-0 top-0 block w-max max-w-[15rem] px-3 text-sm leading-snug text-espuma md:max-w-[19rem] md:text-[0.95rem]">
            {c.text}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function Film() {
  const root = useRef(null)
  const film = useRef({ p: 0 })
  const anchors = useRef({})
  const [reduced, setReduced] = useState(false)
  const [active, setActive] = useState(true)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const r = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReduced(r)
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting))
    io.observe(root.current)
    if (r) { film.current.p = 0.7; return () => io.disconnect() }

    const ctx = gsap.context(() => {
      // entrada do nome depois do loader
      const chars = root.current.querySelectorAll('[data-hero] .split-char')
      gsap.set(chars, { yPercent: 120, rotate: 8 })
      const play = () => gsap.to(chars, { yPercent: 0, rotate: 0, duration: 0.8, ease: 'expo.out', stagger: 0.045 })
      if (window.__loaderDone) play()
      else window.addEventListener('loader:done', play, { once: true })

      // linha do tempo do "vídeo": o scroll controla cada cena
      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          onUpdate: (s) => { film.current.p = s.progress },
        },
      })
      const scene = (sel, a, b) => {
        const el = root.current.querySelector(sel)
        tl.fromTo(el, { opacity: 0, y: 60, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.04 }, a)
          .to(el, { opacity: 0, y: -60, filter: 'blur(10px)', duration: 0.04, ease: 'power2.in' }, b)
      }
      tl.set({}, {}, 1) // a linha do tempo vai de 0 a 1
      tl.to('[data-hero]', { opacity: 0, y: -80, filter: 'blur(12px)', duration: 0.06, ease: 'power2.in' }, 0.09)
      scene('[data-scene="processo"]', 0.17, 0.31)
      scene('[data-scene="codigo"]', 0.39, 0.53)
      scene('[data-scene="resultado"]', 0.6, 0.73)
      tl.fromTo('[data-scene="destaques"]', { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0.8)
      root.current.querySelectorAll('[data-hl]').forEach((el, i) => {
        tl.fromTo(el, { opacity: 0, y: 40, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.035 }, 0.81 + i * 0.035)
      })
      tl.to('[data-progress]', { scaleX: 1, ease: 'none', duration: 1 }, 0)
    }, root)
    return () => { ctx.revert(); io.disconnect() }
  }, [])

  return (
    <section
      id="topo"
      ref={root}
      aria-label="Apresentação"
      className={`relative bg-negro text-espuma [text-shadow:0_2px_24px_rgba(28,22,18,.85)] ${reduced ? '' : 'h-[720vh]'}`}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0">
          <Board3D film={film} anchors={anchors} active={active} />
        </div>
        {/* vinheta quente nas bordas, como luz de estúdio */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_35%,rgba(28,22,18,.55)_75%,rgba(28,22,18,.95)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-negro/90 via-negro/45 to-transparent" />
        {!reduced && <Callouts anchors={anchors} />}

        {/* cena 1: nome */}
        <div data-hero className="absolute inset-0 z-20 flex flex-col justify-between wrap pb-8 pt-24 md:pb-12">
          <h1 aria-label={profile.name} className="display uppercase leading-[0.8] tracking-[-0.06em]">
            <span className="block text-[clamp(4rem,19.5vw,22rem)]">
              <SplitText text={profile.firstName.toUpperCase()} />
            </span>
          </h1>
          <div>
            <p aria-hidden="true" className="display text-right text-[clamp(4rem,19.5vw,22rem)] uppercase leading-[0.8] tracking-[-0.06em]">
              <SplitText text={profile.lastName.toUpperCase()} />
            </p>
            <div className="mt-6 grid gap-4 border-t border-espuma/20 pt-5 md:grid-cols-12">
              <p className="font-display text-[clamp(1.4rem,2.4vw,2.4rem)] font-semibold leading-[1.05] tracking-tight md:col-span-6">{profile.heroTitle}</p>
              <p className="flex items-center gap-3 text-espuma/75 md:col-span-5 md:col-start-8 md:justify-end">
                <img src={asset(profile.photo)} alt="Foto de Camilly Almeida" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
                <span>{profile.headline.replaceAll(' | ', ', ')}. {profile.currentRole}.</span>
              </p>
            </div>
          </div>
        </div>

        {/* cenas 2–4: processo, código, resultado */}
        {story.map((s, i) => (
          <div
            key={s.key}
            data-scene={s.key === 'codigo' ? 'codigo' : s.key}
            className={`pointer-events-none absolute inset-x-0 z-20 wrap opacity-0 ${
              i === 1 ? 'bottom-10 md:bottom-14 md:text-right' : 'bottom-10 md:bottom-14'
            } ${reduced ? 'hidden' : ''}`}
          >
            <div className={i === 1 ? 'md:ml-auto md:max-w-[46rem]' : 'md:max-w-[46rem]'}>
              <p className="text-barrento-claro tabular-nums">{i + 1} de 3</p>
              <h2 className="display mt-2 text-[clamp(3.5rem,11vw,11rem)]">{s.title}</h2>
              <p className={`mt-4 max-w-[44ch] text-lg leading-relaxed text-espuma/85 md:text-xl ${i === 1 ? 'md:ml-auto' : ''}`}>{s.text}</p>
            </div>
          </div>
        ))}

        {/* cena 5: destaques reais */}
        <div data-scene="destaques" className={`absolute inset-0 z-20 flex items-center wrap ${reduced ? 'hidden' : 'opacity-0'}`}>
          <ul className="w-full space-y-6 md:space-y-8">
            {HIGHLIGHTS.map(([big, small], i) => (
              <li key={i} data-hl className={`max-w-[40rem] ${i % 2 ? 'md:ml-auto md:text-right' : ''}`}>
                <p className="display text-[clamp(2.6rem,6.5vw,6.5rem)] text-espuma">{big}</p>
                <p className="mt-1 text-lg text-espuma/75">{small}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* barra de progresso do "vídeo" */}
        {!reduced && (
          <span className="absolute inset-x-0 bottom-0 z-30 h-[2px] bg-espuma/10" aria-hidden="true">
            <span data-progress className="block h-full origin-left scale-x-0 bg-barrento-claro" />
          </span>
        )}
      </div>

      {/* versão sem animação: o mesmo conteúdo, em sequência */}
      {reduced && (
        <div className="wrap section space-y-16">
          {story.map((s, i) => (
            <div key={s.key}>
              <p className="text-barrento-claro">{i + 1} de 3</p>
              <h2 className="display text-[clamp(3rem,8vw,7rem)]">{s.title}</h2>
              <p className="mt-3 max-w-[52ch] text-lg text-espuma/85">{s.text}</p>
            </div>
          ))}
          <ul className="space-y-6">
            {HIGHLIGHTS.map(([big, small], i) => (
              <li key={i}><p className="display text-[clamp(2.4rem,5vw,4.5rem)]">{big}</p><p className="text-espuma/75">{small}</p></li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
