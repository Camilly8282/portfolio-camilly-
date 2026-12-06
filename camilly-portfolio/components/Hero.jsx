'use client'

/**
 * Cena 1 — Hero em tela cheia.
 * CAMILLY / ALMEIDA em tipografia gigante sobre o campo 3D das duas águas.
 * Ao rolar, as duas linhas se afastam (uma para cada lado) e as águas se encontram.
 */
import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitText from './SplitText'
import { profile } from '@/data/profile'
import { asset } from '@/lib/asset'

const Particles = dynamic(() => import('./Particles'), { ssr: false })

export default function Hero() {
  const root = useRef(null)
  const field = useRef({ a: 'waters', b: 'flow', t: 0 })
  const title = useRef(null)

  // o nome ocupa a largura inteira: mede a linha mais larga e ajusta o tamanho,
  // sem passar da altura disponível da tela
  useEffect(() => {
    const el = title.current
    if (!el) return
    const fit = () => {
      el.style.fontSize = '100px'
      const widest = Math.max(...[...el.children].map((c) => c.getBoundingClientRect().width))
      const cs = getComputedStyle(el.parentElement)
      const avail = el.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 2
      const byWidth = (100 * avail) / widest
      const byHeight = (window.innerHeight - (window.innerWidth < 768 ? 360 : 300)) / 1.62
      el.style.fontSize = `${Math.max(56, Math.min(byWidth, byHeight))}px`
    }
    fit()
    document.fonts?.load('760 100px "Bricolage Grotesque Variable"').then(fit).catch(() => {})
    document.fonts?.ready.then(fit)
    window.addEventListener('resize', fit)
    // reajusta quando a fonte termina de carregar e muda a largura das linhas
    let last = ''
    const ro = new ResizeObserver(() => {
      const key = [...el.children].map((c) => Math.round(c.getBoundingClientRect().width)).join()
      if (key !== last) { fit(); last = [...el.children].map((c) => Math.round(c.getBoundingClientRect().width)).join() }
    })
    ;[...el.children].forEach((c) => ro.observe(c))
    return () => { window.removeEventListener('resize', fit); ro.disconnect() }
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      const chars = root.current.querySelectorAll('.split-char')
      const rest = root.current.querySelectorAll('[data-hero-fade]')
      if (reduce) return
      gsap.set(chars, { yPercent: 120, rotate: 8 })
      gsap.set(rest, { opacity: 0, y: 16 })
      const play = () => {
        gsap.to(chars, { yPercent: 0, rotate: 0, duration: 0.8, ease: 'expo.out', stagger: 0.045 })
        gsap.to(rest, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.08, delay: 0.5 })
      }
      if (window.__loaderDone) play()
      else window.addEventListener('loader:done', play, { once: true })

      // saída da cena: as linhas se separam como as duas margens do rio
      const out = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
          onUpdate: (s) => { field.current.t = s.progress },
        },
      })
      out.to('[data-line="1"]', { xPercent: -18, ease: 'none' }, 0)
        .to('[data-line="2"]', { xPercent: 18, ease: 'none' }, 0)
        .to('[data-hero-scene]', { opacity: 0.15, ease: 'none' }, 0)
        .to('[data-hero-bg]', { yPercent: 22, scale: 1.08, ease: 'none' }, 0)
        .to('[data-hero-info]', { yPercent: -40, ease: 'none' }, 0)
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="topo" ref={root} className="relative h-svh min-h-[620px] overflow-hidden bg-areia">
      <div data-hero-bg className="absolute inset-0">
        <Particles state={field} className="absolute inset-0" size={0.045} camZ={5.2} />
      </div>

      <div data-hero-scene className="wrap relative flex h-full flex-col justify-end pb-8 pt-24 md:pb-12">
        <h1 ref={title} aria-label={profile.name} className="display uppercase leading-[0.79] tracking-[-0.06em]" style={{ fontSize: 'clamp(4.4rem, 20.5vw, 30rem)' }}>
          <span data-line="1" className="block w-max">
            <SplitText text={profile.firstName.toUpperCase()} />
          </span>
          <span data-line="2" className="ml-auto block w-max">
            <SplitText text={profile.lastName.toUpperCase()} />
          </span>
        </h1>

        <div data-hero-info className="mt-8 grid gap-6 border-t border-negro/20 pt-5 md:mt-10 md:grid-cols-12">
          <p data-hero-fade className="font-display text-[clamp(1.5rem,2.6vw,2.6rem)] font-semibold leading-[1.05] tracking-tight md:col-span-5">
            {profile.heroTitle}
          </p>
          <div data-hero-fade className="flex items-start gap-4 md:col-span-6 md:col-start-7">
            <img
              src={asset(profile.photo)}
              alt="Foto de Camilly Almeida"
              width={56}
              height={56}
              className="hidden h-14 w-14 shrink-0 rounded-full object-cover grayscale-[35%] sm:block"
            />
            <p className="max-w-[58ch] leading-relaxed text-negro/85">
              {profile.headline.replaceAll(' | ', ', ')}. {profile.currentRole}, {profile.location}. Mais de 2 anos entre TOTVS, LG e
              Grupo Alemã, 15 projetos entregues, <strong className="font-semibold text-negro">Medalha Diamante no Festival Reinvent LG</strong> e{' '}
              <strong className="font-semibold text-negro">2º lugar na Semana de Engenharia</strong> em 2025 e 2024.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
