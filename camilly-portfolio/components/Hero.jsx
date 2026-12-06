'use client'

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
  // as duas águas correm separadas e se encontram conforme o scroll
  const field = useRef({ a: 'waters', b: 'flow', t: 0 })

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      const chars = root.current.querySelectorAll('.split-char')
      const rest = root.current.querySelectorAll('[data-hero-fade]')
      if (reduce) return
      gsap.set(chars, { yPercent: 110 })
      gsap.set(rest, { opacity: 0, y: 16 })
      const play = () => {
        gsap.to(chars, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.02 })
        gsap.to(rest, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.08, delay: 0.45 })
      }
      if (window.__loaderDone) play()
      else window.addEventListener('loader:done', play, { once: true })

      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (s) => { field.current.t = s.progress },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="topo" ref={root} className="relative flex min-h-svh flex-col justify-end overflow-hidden pb-10 pt-28 md:pb-14">
      <Particles
        state={field}
        className="absolute inset-x-0 top-[6%] h-[52%] opacity-90 md:inset-y-0 md:left-[38%] md:right-0 md:top-0 md:h-full"
        size={0.04}
      />

      <div className="wrap relative">
        <h1 className="display max-w-[14ch] text-[clamp(3rem,11.6vw,14rem)]">
          <SplitText text={profile.heroTitle} />
        </h1>

        <div className="mt-10 grid gap-8 border-t border-negro/20 pt-6 md:mt-14 md:grid-cols-12 md:gap-6">
          <div data-hero-fade className="flex items-center gap-4 md:col-span-4">
            <img
              src={asset(profile.photo)}
              alt="Foto de Camilly Almeida"
              width={64}
              height={64}
              className="h-16 w-16 rounded-full object-cover grayscale-[35%]"
            />
            <p className="leading-snug">
              <strong className="font-semibold">{profile.name}</strong>
              <br />
              <span className="text-negro/70">{profile.currentRole}, {profile.location}</span>
            </p>
          </div>
          <p data-hero-fade className="max-w-[62ch] text-lg leading-relaxed md:col-span-7 md:col-start-6">
            Mais de 2 anos entre TOTVS, LG e Grupo Alemã, com 15 projetos entregues. O Parts Collection System levou a{' '}
            <strong className="font-semibold">Medalha Diamante no Festival Reinvent LG</strong>, e o WAVE e o CAIÇA ficaram em{' '}
            <strong className="font-semibold">2º lugar na Semana de Engenharia</strong> de 2025 e 2024.
          </p>
        </div>
      </div>
    </section>
  )
}
