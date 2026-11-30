import { profile } from '../data/profile'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import Portrait from './Portrait'

export default function About() {
  return (
    <section className="section" id="sobre" aria-labelledby="sobre-title">
      <div className="container">
        <SectionHeader index="01" eyebrow="Sobre mim" id="sobre-title" title="Do processo ao código — e de volta ao resultado." />
        <div className={`about ${profile.photo ? 'about--photo' : ''}`}>
          {profile.photo && <Portrait />}
          <div className="about__text">
            {profile.about.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 80}>
                {p}
              </Reveal>
            ))}
          </div>
          <ul className="about__traits">
            {profile.aboutTraits.map((t, i) => (
              <Reveal as="li" key={t.label} delay={120 + i * 100} className="trait card">
                <span className="trait__index">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t.label}</h3>
                <p>{t.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
