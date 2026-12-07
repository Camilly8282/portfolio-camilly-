'use client'

/** prefers-reduced-motion lido só depois de montar (no servidor é sempre false), para não quebrar a hidratação. */
import { useEffect, useState } from 'react'

export function useReduced() {
  const [r, setR] = useState(false)
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)')
    setR(m.matches)
    const on = (e) => setR(e.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return r
}
