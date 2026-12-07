'use client'

/**
 * Loader (cena 0, "antes da porta"): CAMILLY / ALMEIDA ajustado à largura da tela (nunca corta,
 * nem no celular) e o contador 0→100. No fim, a tela gira para trás em perspectiva, como uma porta.
 * Aparece uma vez por sessão; com movimento reduzido, não aparece.
 */
import { useEffect, useRef, useState } from 'react'
import { animate, motion } from 'framer-motion'
import { profile } from '@/data/profile'
import { useFitText } from './fx/useFitText'

export default function Loader() {
  const name = useRef(null)
  const [n, setN] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  useFitText(name, { maxHeightRatio: 0.2, min: 32 })

  useEffect(() => {
    const html = document.documentElement
    const finish = () => {
      html.classList.remove('is-loading')
      try { sessionStorage.setItem('cd-loaded', '1') } catch {}
      window.__loaderDone = true
      window.dispatchEvent(new Event('loader:done'))
    }
    if (html.classList.contains('skip-loader')) { setGone(true); finish(); return }
    const c = animate(0, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => { setLeaving(true); finish() },
    })
    return () => c.stop()
  }, [])

  if (gone) return null
  return (
    <div id="loader" className="fixed inset-0 z-[100] [perspective:1400px]" role="status" aria-label={`Carregando o portfólio: ${n}%`}>
      <motion.div
        className="flex h-full flex-col justify-between bg-negro py-6 text-espuma md:py-8"
        style={{ transformOrigin: '50% 0%' }}
        animate={leaving ? { rotateX: 75, opacity: 0, scale: 0.92 } : { rotateX: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.7, 0, 0.3, 1] }}
        onAnimationComplete={() => leaving && setGone(true)}
      >
        <div className="wrap flex items-center justify-between text-sm text-espuma/60">
          <span className="font-display text-base font-semibold text-espuma">{profile.brand}</span>
          <span>{profile.location}</span>
        </div>

        <div ref={name} className="wrap display uppercase leading-[0.82] tracking-[-0.055em]">
          <span data-fit-line className="block w-max">{profile.firstName}</span>
          <span data-fit-line className="ml-auto block w-max">{profile.lastName}</span>
        </div>

        <div className="wrap">
          <div className="flex items-end justify-between gap-4">
            <p className="max-w-[22ch] text-sm text-espuma/60">{profile.headline.replaceAll(' | ', ', ')}</p>
            <p className="display tabular-nums text-[clamp(3.5rem,14vw,10rem)] leading-[0.8] text-barrento-claro">
              {n}
              <span className="text-[0.4em] text-espuma/50">%</span>
            </p>
          </div>
          <span className="mt-4 block h-[2px] w-full bg-espuma/10">
            <span className="block h-full origin-left bg-barrento-claro" style={{ transform: `scaleX(${n / 100})` }} />
          </span>
        </div>
      </motion.div>
    </div>
  )
}
