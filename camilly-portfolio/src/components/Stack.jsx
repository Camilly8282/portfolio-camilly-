import { stack } from '../data/profile'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import Icon from './Icons'

export default function Stack() {
  return (
    <section className="section" id="stack" aria-labelledby="stack-title">
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="Stack tecnológica"
          id="stack-title"
          title="Ferramentas que uso para construir."
        />
        <div className="stack-grid">
          {stack.map((g, i) => (
            <Reveal key={g.group} delay={i * 70} className="stack-card card">
              <div className="stack-card__head">
                <span className="stack-card__icon">
                  <Icon name={g.icon} size={20} />
                </span>
                <h3>{g.group}</h3>
              </div>
              <ul className="tags">
                {g.items.map((item) => (
                  <li key={item} className="tag tag--lg">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
