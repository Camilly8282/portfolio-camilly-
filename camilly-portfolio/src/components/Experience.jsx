import { experience } from '../data/profile'
import Reveal from './Reveal'
import SectionHeader from './SectionHeader'
import Icon from './Icons'

export default function Experience() {
  return (
    <section className="section" id="experiencia" aria-labelledby="exp-title">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Experiência"
          id="exp-title"
          title="Trajetória construída na prática."
          intro="ERP e bancos de dados, P&D com automação e, hoje, desenvolvimento de sistemas que conectam setores inteiros."
        />

        <ol className="timeline">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company} delay={i * 90} className={`timeline__item ${job.current ? 'is-current' : ''}`}>
              <span className="timeline__marker" aria-hidden="true" />
              <article className="timeline__card card">
                <header className="timeline__head">
                  <div>
                    <h3 className="timeline__company">{job.company}</h3>
                    <p className="timeline__area">{job.area}</p>
                  </div>
                  {job.period && (
                    <span className={`pill ${job.current ? 'pill--live' : ''}`}>
                      {job.current && <span className="status-dot" />}
                      {job.period}
                    </span>
                  )}
                </header>
                <p className="timeline__summary">{job.summary}</p>
                <ul className="timeline__list">
                  {job.highlights.map((h) => (
                    <li key={h}>
                      <Icon name="check" size={16} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <ul className="tags" aria-label="Tecnologias e temas">
                  {job.tags.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
