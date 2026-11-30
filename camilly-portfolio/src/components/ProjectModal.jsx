import { useEffect, useRef } from 'react'
import ProjectVisual from './ProjectVisual'
import FlowDiagram from './FlowDiagram'
import Icon from './Icons'

const assetUrl = (src) => (/^https?:/.test(src) ? src : `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`)

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    document.body.classList.add('no-scroll')
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && dialogRef.current) {
        const els = [...dialogRef.current.querySelectorAll(FOCUSABLE)]
        if (!els.length) return
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('no-scroll')
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const titleId = `modal-title-${project.id}`

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={dialogRef}>
        <div className="modal__close-wrap">
          <button className="icon-btn modal__close" onClick={onClose} ref={closeRef} aria-label="Fechar detalhes do projeto">
            <Icon name="close" size={20} />
          </button>
        </div>

        <header className="modal__hero">
          <div className="modal__hero-text">
            <p className="eyebrow">
              <span className="eyebrow__index">{project.number}</span>
              <span className="eyebrow__line" aria-hidden="true" />
              {project.categories.join(' · ')}
            </p>
            <h2 id={titleId} className="modal__title">
              {project.title}
            </h2>
            {project.subtitle && <p className="modal__subtitle">{project.subtitle}</p>}
            {project.org && <p className="modal__org">Desenvolvido na {project.org === 'Grupo Alemã' ? 'empresa ' : ''}{project.org}</p>}
            {project.award && <p className="award award--lg">🏅 {project.award}</p>}
            <p className="modal__desc">{project.description}</p>
          </div>
          <div className="modal__hero-art">
            <ProjectVisual type={project.visual} id={`${project.id}-modal`} labels={project.nodes} />
          </div>
        </header>

        {project.images?.length > 0 && (
          <section className="modal__block modal__block--full">
            <h3>Telas do sistema</h3>
            <div className={`gallery ${project.images.length === 1 ? 'gallery--single' : ''}`}>
              {project.images.map((img) => (
                <figure key={img.src}>
                  <a href={assetUrl(img.src)} target="_blank" rel="noopener noreferrer" aria-label={`Abrir imagem: ${img.alt}`}>
                    <img src={assetUrl(img.src)} alt={img.alt} loading="lazy" width="1280" height="800" />
                  </a>
                  <figcaption>
                    <span className={`shot-tag ${img.real ? 'shot-tag--real' : ''}`}>{img.real ? 'real' : 'ilustrativa'}</span>
                    {img.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
            {project.images.some((img) => !img.real) && (
              <p className="gallery__note">
                Telas marcadas como ilustrativas usam dados fictícios{project.confidential ? ': o sistema real é de uso interno e confidencial.' : '.'}
              </p>
            )}
          </section>
        )}

        <div className="modal__grid">
          <section className="modal__block">
            <h3>Contexto do problema</h3>
            <p>{project.problem}</p>
          </section>
          <section className="modal__block">
            <h3>Objetivo da solução</h3>
            <p>{project.goal}</p>
          </section>
        </div>

        <section className="modal__block modal__block--full">
          <h3>Arquitetura e fluxo de funcionamento</h3>
          <FlowDiagram steps={project.flow} />
        </section>

        <div className="modal__grid">
          <section className="modal__block">
            <h3>Funcionalidades</h3>
            <ul className="check-list">
              {project.features.map((f) => (
                <li key={f}>
                  <Icon name="check" size={16} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="modal__block">
            <h3>Tecnologias utilizadas</h3>
            <ul className="tags">
              {project.tech.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </section>
        </div>


        <footer className="modal__footer">
          {project.repo && (
            <a className="btn btn--primary" href={project.repo} target="_blank" rel="noopener noreferrer">
              <Icon name="github" size={18} /> Ver repositório
            </a>
          )}
          {project.demo && (
            <a className="btn btn--ghost" href={project.demo} target="_blank" rel="noopener noreferrer">
              Ver demonstração <Icon name="arrowUpRight" size={16} />
            </a>
          )}
          {!project.repo && !project.demo && (
            <p className="modal__note">
              <Icon name="lock" size={16} />
              {project.confidential
                ? 'Projeto corporativo — código e telas não são públicos. Ilustrações e diagrama são representações conceituais.'
                : 'Repositório público ainda não disponível. Ilustrações e diagrama são representações conceituais.'}
            </p>
          )}
        </footer>
      </div>
    </div>
  )
}
