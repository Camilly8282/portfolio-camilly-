'use client'

/** Loader: contador 0–100 com a marca. Aparece uma vez por sessão; some de imediato com movimento reduzido. */
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { profile } from '@/data/profile'

export default function Loader() {
  const root = useRef(null)
  const num = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    const html = document.documentElement
    const finish = () => {
      html.classList.remove('is-loading')
      try { sessionStorage.setItem('cd-loaded', '1') } catch {}
      window.__loaderDone = true
      window.dispatchEvent(new Event('loader:done'))
    }
    if (html.classList.contains('skip-loader')) { finish(); return }

    const counter = { v: 0 }
    const tl = gsap.timeline()
    tl.to(counter, {
      v: 100,
      duration: 1.5,
      ease: 'power2.inOut',
      onUpdate: () => {
        const v = Math.round(counter.v)
        if (num.current) num.current.textContent = String(v)
        if (bar.current) bar.current.style.transform = `scaleX(${counter.v / 100})`
      },
    })
      .to(root.current.querySelectorAll('[data-fade]'), { opacity: 0, y: -20, duration: 0.35, ease: 'power2.in' })
      .add(finish, '-=0.05')
      .to(root.current, { yPercent: -100, duration: 0.8, ease: 'expo.inOut' }, '<')
      .set(root.current, { display: 'none' })
    return () => tl.kill()
  }, [])

  return (
    <div
      id="loader"
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-negro text-espuma wrap py-8"
      role="status"
      aria-label="Carregando o portfólio"
    >
      <p data-fade className="font-display text-xl font-semibold tracking-tight">{profile.brand}</p>
      <div data-fade className="flex items-end justify-between gap-6">
        <p className="max-w-[18ch] text-sm text-espuma/60">{profile.headline.replaceAll(' | ', ', ')}</p>
        <p className="display tabular-nums text-[28vw] leading-[0.8] md:text-[18vw]">
          <span ref={num}>0</span>
        </p>
      </div>
      <span ref={bar} data-fade className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-barrento" />
    </div>
  )
}
