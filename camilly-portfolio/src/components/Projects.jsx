import { useMemo, useState } from 'react'
import { CATEGORIES, projects } from '../data/projects'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import ProjectVisual from './ProjectVisual'
import ProjectModal from './ProjectModal'
import Icon from './Icons'

const assetUrl = (src) => (/^https?:/.test(src) ? src : `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`)

function ProjectCard({ project, featured, onOpen }) {
  return (
    <article className={`project-card card ${featured ? 'project-card--featured' : ''}`}>
      <div className="project-card__media">
        {project.images?.length ? (
          <img
            className={`project-card__shot${project.images[0].cover ? ' project-card__shot--center' : ''}`}
            src={assetUrl(project.images[0].src)}
            alt={project.images[0].alt}
            style={project.images[0].cover ? { objectPosition: project.images[0].cover } : undefined}
            loading="lazy"
            width="1280"
            height="800"
          />
        ) : (
          <ProjectVisual type={project.visual} id={`${project.id}-card`} labels={project.nodes} />
        )}
        <span className="project-card__number" aria-hidden="true">
          {project.number}
        </span>
      </div>
      <div className="project-card__body">
        <ul className="project-card__cats" aria-label="Categorias">
          {project.categories.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h3 className="project-card__title">{project.title}</h3>
        {project.award && <p className="award">🏅 {project.award}</p>}
        {(project.subtitle || project.org) && (
          <p className="project-card__sub">{[project.subtitle, project.org].filter(Boolean).join(' · ')}</p>
        )}
        <p className="project-card__summary">{project.summary}</p>
        <ul className="tags tags--compact" aria-label="Tecnologias">
          {project.tech.slice(0, featured ? 6 : 4).map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        <button
          className="project-card__open"
          onClick={(e) => onOpen(project, e.currentTarget)}
          aria-haspopup="dialog"
        >
          Ver detalhes do projeto <Icon name="arrowRight" size={16} />
          <span className="visually-hidden">: {project.title}</span>
        </button>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('Todos')
  const [selected, setSelected] = useState(null)
  const [opener, setOpener] = useState(null)

  const list = useMemo(
    () => (filter === 'Todos' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  )

  const counts = useMemo(() => {
    const c = { Todos: projects.length }
    projects.forEach((p) => p.categories.forEach((cat) => (c[cat] = (c[cat] || 0) + 1)))
    return c
  }, [])

  const open = (project, el) => {
    setOpener(el)
    setSelected(project)
  }
  const close = () => {
    setSelected(null)
    opener?.focus()
  }

  return (
    <section className="section section--projects" id="projetos" aria-labelledby="proj-title">
      <div className="section-glow" aria-hidden="true" />
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="Projetos"
          id="proj-title"
          title="Problemas reais, soluções que funcionam."
          intro="15 projetos entre a indústria, a empresa e a faculdade — de sistemas premiados na LG a IA aplicada e IoT. Abra cada projeto para ver contexto, arquitetura e tecnologias."
        />

        <Reveal className="filters" role="group" aria-label="Filtrar projetos por categoria">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter ${filter === cat ? 'is-active' : ''}`}
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
            >
              {cat}
              <span className="filter__count">{counts[cat] || 0}</span>
            </button>
          ))}
        </Reveal>

        <p className="visually-hidden" aria-live="polite">
          {list.length} projeto(s) exibido(s)
        </p>

        <div className={`projects-grid ${filter === 'Todos' ? 'projects-grid--all' : ''}`} key={filter}>
          {list.map((p, i) => {
            const rest = list.length - 1
            const tail = filter === 'Todos' && i > 0 && rest % 3 === 2 && i >= list.length - 2 ? ' span-half' : ''
            return (
            <Reveal key={p.id} delay={Math.min(i, 6) * 70} className={`projects-grid__cell${tail}`}>
              <ProjectCard project={p} featured={filter === 'Todos' && i === 0} onOpen={open} />
            </Reveal>
            )
          })}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={close} />}
    </section>
  )
}
