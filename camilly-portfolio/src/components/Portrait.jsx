import { useRef } from 'react'
import { profile } from '../data/profile'
import Reveal from './Reveal'

/** Foto com moldura animada e leve inclinação 3D seguindo o mouse. */
export default function Portrait() {
  const ref = useRef(null)
  const src = `${import.meta.env.BASE_URL}${profile.photo}`

  const onMove = (e) => {
    const el = ref.current
    if (!el || window.matchMedia?.('(hover: none)').matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`)
    el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`)
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <Reveal className="portrait-wrap">
      <figure className="portrait" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
        <div className="portrait__frame">
          <img src={src} alt={`Foto de ${profile.name}`} width="479" height="599" loading="lazy" />
          <span className="portrait__shine" aria-hidden="true" />
        </div>
        <figcaption className="portrait__chip portrait__chip--a">
          <span className="status-dot" /> {profile.location}
        </figcaption>
        <span className="portrait__chip portrait__chip--b" aria-hidden="true">
          {'</>'} {profile.education}
        </span>
      </figure>
    </Reveal>
  )
}
