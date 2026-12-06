'use client'

/** Lenis (scroll suave) sincronizado com o ticker do GSAP e o ScrollTrigger. */
import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4) })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    if (document.documentElement.classList.contains('is-loading')) lenis.stop()
    const onDone = () => lenis.start()
    window.addEventListener('loader:done', onDone)

    // links internos (#projetos etc.) passam pelo Lenis
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const el = document.querySelector(a.getAttribute('href'))
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el, { offset: 0, duration: 1.2 })
      history.replaceState(null, '', a.getAttribute('href'))
    }
    document.addEventListener('click', onClick)

    return () => {
      gsap.ticker.remove(raf)
      window.removeEventListener('loader:done', onDone)
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [])
  return null
}
