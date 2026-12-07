'use client'

/**
 * Abertura em formato de filme (inspirada nos sites "scroll que roda como vídeo"):
 * uma placa ESP32 em 3D fica no centro da tela, presa, enquanto o scroll avança a "linha do tempo".
 * Os textos entram e saem por cima do objeto, e etiquetas com linhas finas apontam para as partes da placa.
 *
 * Cenas (progresso do scroll):
 *   hero 0–.13, processo .17–.31, código .39–.53, resultado .6–.73, destaques .77–.88, mergulho no chip .88–1
 * GSAP ScrollTrigger: só a linha do tempo presa (scrub) e o parallax em camadas.
 * Framer Motion: entrada do nome (letra por letra) e parallax das camadas com o mouse.
 */
import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import MotionSplit from './fx/MotionSplit'
import { useFitText } from './fx/useFitText'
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

/* camada do hero que segue o mouse com um fator próprio (parallax em camadas) */
function MouseLayer({ mx, my, depth, className = '', children }) {
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform(my, (v) => v * depth * 0.6)
  return <motion.div className={className} style={{ x, y }}>{children}</motion.div>
}

export default function Film() {
  const root = useRef(null)
  const hero = useRef(null)
  const top = useRef(null)
  const bottom = useRef(null)
  const film = useRef({ p: 0 })
  const anchors = useRef({})
  const [reduced, setReduced] = useState(false)
  const [active, setActive] = useState(true)
  const [play, setPlay] = useState(false)
  useFitText(hero, { maxHeightRatio: 0.19, min: 48, slack: 4 })

  // mouse: -1..1, suavizado; no toque fica em 0 (só o scroll move as camadas)
  const rawX = useMotionValue(0), rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 })
  const my = useSpring(rawY, { stiffness: 60, damping: 18 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    const move = (e) => { rawX.set((e.clientX / innerWidth - 0.5) * 2); rawY.set((e.clientY / innerHeight - 0.5) * 2) }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [rawX, rawY])

  // faixa livre entre CAMILLY e ALMEIDA: a placa 3D se encaixa nela sem encostar no nome
  useEffect(() => {
    const measure = () => {
      if (!top.current || !bottom.current) return
      const a = top.current.getBoundingClientRect(), b = bottom.current.getBoundingClientRect()
      film.current.band = { top: a.bottom, bottom: b.top }
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(hero.current)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const r = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReduced(r)
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting))
    io.observe(root.current)
    if (window.__loaderDone) setPlay(true)
    const onDone = () => setPlay(true)
    window.addEventListener('loader:done', onDone)
    if (r) { film.current.p = 0; return () => { io.disconnect(); window.removeEventListener('loader:done', onDone) } }

    const ctx = gsap.context(() => {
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
      // hero: cada camada sobe numa velocidade diferente (parallax em camadas)
      tl.to('[data-layer="top"]', { y: -160, ease: 'none', duration: 0.12 }, 0)
        .to('[data-layer="bottom"]', { y: -90, ease: 'none', duration: 0.12 }, 0)
        .to('[data-layer="line"]', { y: -260, ease: 'none', duration: 0.12 }, 0)
        .to('[data-layer="meta"]', { y: -200, ease: 'none', duration: 0.12 }, 0)
        .to('[data-hero]', { opacity: 0, filter: 'blur(12px)', duration: 0.05, ease: 'power2.in' }, 0.08)
      scene('[data-scene="processo"]', 0.17, 0.31)
      scene('[data-scene="codigo"]', 0.39, 0.53)
      scene('[data-scene="resultado"]', 0.6, 0.73)
      tl.fromTo('[data-scene="destaques"]', { opacity: 0 }, { opacity: 1, duration: 0.02 }, 0.77)
      root.current.querySelectorAll('[data-hl]').forEach((el, i) => {
        tl.fromTo(el, { opacity: 0, y: 40, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.025 }, 0.775 + i * 0.022)
      })
      tl.to('[data-scene="destaques"]', { opacity: 0, scale: 1.15, filter: 'blur(10px)', duration: 0.03, ease: 'power2.in' }, 0.88)
      // mergulho: luz quente enche a tela e depois escurece (entrada do corredor)
      tl.fromTo('[data-flash]', { opacity: 0 }, { opacity: 1, duration: 0.04, ease: 'power2.in' }, 0.93)
        .fromTo('[data-black]', { opacity: 0 }, { opacity: 1, duration: 0.03, ease: 'none' }, 0.97)
      tl.to('[data-progress]', { scaleX: 1, ease: 'none', duration: 1 }, 0)
    }, root)
    return () => { ctx.revert(); io.disconnect(); window.removeEventListener('loader:done', onDone) }
  }, [])

  return (
    <section
      id="topo"
      data-room="0"
      ref={root}
      aria-label="Apresentação"
      className={`relative bg-negro text-espuma [text-shadow:0_2px_24px_rgba(28,22,18,.85)] ${reduced ? '' : 'h-[760vh]'}`}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0">
          <Board3D film={film} anchors={anchors} active={active} />
        </div>
        {/* vinheta quente nas bordas, como luz de estúdio */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_35%,rgba(28,22,18,.55)_75%,rgba(28,22,18,.95)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-negro/90 via-negro/40 to-transparent" />
        {!reduced && <Callouts anchors={anchors} />}

        {/* cena 1: nome, em camadas */}
        <div ref={hero} data-hero className="wrap pointer-events-none absolute inset-0 z-20 flex flex-col justify-between pb-6 pt-20 md:pb-10 md:pt-24">
          <MouseLayer mx={mx} my={my} depth={-10}>
            <div data-layer="top">
              <h1 ref={top} aria-label={profile.name} className="display w-max uppercase leading-[0.8] tracking-[-0.06em]">
                <span data-fit-line className="block w-max">
                  <MotionSplit text={profile.firstName.toUpperCase()} play={play} stagger={0.045} />
                </span>
              </h1>
            </div>
          </MouseLayer>
          <div>
            <MouseLayer mx={mx} my={my} depth={-5}>
              <div data-layer="bottom">
                <p ref={bottom} aria-hidden="true" className="display ml-auto w-max uppercase leading-[0.8] tracking-[-0.06em]">
                  <span data-fit-line className="block w-max">
                    <MotionSplit text={profile.lastName.toUpperCase()} play={play} stagger={0.045} delay={0.15} />
                  </span>
                </p>
              </div>
            </MouseLayer>
            <div className="mt-5 grid gap-3 border-t border-espuma/20 pt-4 text-base md:mt-6 md:grid-cols-12 md:gap-4 md:pt-5">
              <MouseLayer mx={mx} my={my} depth={-16} className="md:col-span-6">
                <p data-layer="line" className="font-display text-[clamp(1.3rem,2.3vw,2.3rem)] font-semibold leading-[1.05] tracking-tight">{profile.heroTitle}</p>
              </MouseLayer>
              <MouseLayer mx={mx} my={my} depth={-12} className="md:col-span-5 md:col-start-8">
                <p data-layer="meta" className="flex items-center gap-3 text-[0.95rem] leading-snug text-espuma/75 md:justify-end">
                  <img src={asset(profile.photo)} alt="Foto de Camilly Almeida" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
                  <span>{profile.headline.replaceAll(' | ', ', ')}. {profile.currentRole}.</span>
                </p>
              </MouseLayer>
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

        {/* mergulho no chip */}
        <div data-flash className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(circle_at_50%_50%,#fff3e0_0%,#d9b48c_35%,#1c1612_85%)] opacity-0" />
        <div data-black className="pointer-events-none absolute inset-0 z-30 bg-negro opacity-0" />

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
