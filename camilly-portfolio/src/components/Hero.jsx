import { Fragment, useEffect, useState } from 'react'
import { profile } from '../data/profile'
import Icon from './Icons'
import { introWillShow } from './Intro'

/* Linhas do "editor" exibido ao lado do título. Cada linha é uma lista de tokens [classe, texto]. */
const codeLines = [
  [['kw', 'const'], ['', ' '], ['var', 'developer'], ['', ' = {']],
  [['', '  '], ['key', 'name'], ['', ': '], ['str', `'${profile.name}'`], ['', ',']],
  [['', '  '], ['key', 'role'], ['', ': '], ['str', "'Agente de Transformação Digital'"], ['', ',']],
  [['', '  '], ['key', 'focus'], ['', ': ['], ['str', "'Full Stack'"], ['', ', '], ['str', "'Automation'"], ['', ', '], ['str', "'AI'"], ['', '],']],
  [['', '  '], ['key', 'experience'], ['', ': ['], ['str', "'TOTVS'"], ['', ', '], ['str', "'LG'"], ['', ', '], ['str', "'Grupo Alemã'"], ['', '],']],
  [['', '  '], ['key', 'stack'], ['', ': ['], ['str', "'Python'"], ['', ', '], ['str', "'Django'"], ['', ', '], ['str', "'React'"], ['', ', '], ['str', "'SQL'"], ['', '],']],
  [['', '}']],
  [['', '']],
  [['fn', 'solve'], ['', '(problemaReal)']],
  [['', '  .'], ['fn', 'then'], ['', '('], ['var', 'automatizar'], ['', ')']],
  [['', '  .'], ['fn', 'then'], ['', '('], ['var', 'integrar'], ['', ')']],
  [['', '  .'], ['fn', 'then'], ['', '('], ['var', 'gerarResultado'], ['', ')']],
]

const TITLE = [
  { t: 'Transformando' },
  { t: 'ideias' },
  { t: 'em' },
  { t: 'soluções', hl: true },
  { t: 'inteligentes.', hl: true },
]

function CodeWindow() {
  const reduce =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [shown, setShown] = useState(reduce ? codeLines.length : 0)
  const [started, setStarted] = useState(
    () => typeof document !== 'undefined' && document.documentElement.classList.contains('is-ready'),
  )

  useEffect(() => {
    if (started) return
    const go = () => setStarted(true)
    // A intro pode já ter terminado (ou nem ter aparecido) antes deste efeito rodar
    if (document.documentElement.classList.contains('is-ready') || !introWillShow) {
      go()
      return
    }
    window.addEventListener('intro:done', go)
    return () => window.removeEventListener('intro:done', go)
  }, [started])

  useEffect(() => {
    if (!started || shown >= codeLines.length) return
    const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 600 : 140)
    return () => clearTimeout(t)
  }, [shown, started])

  return (
    <div className="code-window" aria-hidden="true">
      <div className="code-window__bar">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="code-window__file">developer.js</span>
      </div>
      <pre className="code-window__body">
        {codeLines.map((line, i) => (
          <div key={i} className={`code-line ${i < shown ? 'is-shown' : ''}`}>
            <span className="code-line__n">{String(i + 1).padStart(2, '0')}</span>
            <code>
              {line.map(([cls, txt], j) => (
                <span key={j} className={cls ? `tk-${cls}` : undefined}>
                  {txt}
                </span>
              ))}
              {i === Math.min(shown, codeLines.length) - 1 && <span className="caret" />}
            </code>
          </div>
        ))}
      </pre>
      <div className="code-window__status">
        <span className="status-dot" /> build ok
        <span className="code-window__sep">·</span> main
        <span className="code-window__sep">·</span> UTF-8
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="glow glow--violet" />
        <div className="glow glow--blue" />
        <div className="glow glow--magenta" />
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__badge">
            <span className="status-dot" />
            {profile.headline}
          </p>

          <p className="hero__name">
            Olá, eu sou <strong>{profile.name}</strong>
            <span className="hero__role">
              {' — '}
              <span className="hero__tagline">{profile.tagline || profile.role}</span>
            </span>
          </p>

          <h1 className="hero__title" id="hero-title" aria-label="Transformando ideias em soluções inteligentes.">
            {TITLE.map((w, i) => (
              <Fragment key={i}>
                <span className="word" aria-hidden="true">
                  <span className={`word__in ${w.hl ? 'gradient-text' : ''}`} style={{ '--w': i }}>
                    {w.t}
                  </span>
                </span>
                {i < TITLE.length - 1 && ' '}
              </Fragment>
            ))}
          </h1>

          <p className="hero__subtitle">{profile.heroSubtitle}</p>

          <div className="hero__ctas">
            <a href="#projetos" className="btn btn--primary" data-magnetic="0.35">
              Conheça meus projetos <Icon name="arrowRight" size={18} />
            </a>
            <a href="#contato" className="btn btn--ghost" data-magnetic="0.25">
              Entre em contato
            </a>
          </div>

          <ul className="hero__social" aria-label="Redes profissionais">
            <li>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={18} /> github.com/{profile.links.githubUser}
              </a>
            </li>
            {profile.links.linkedin && (
              <li>
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                  <Icon name="linkedin" size={18} /> LinkedIn
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="orbit" aria-hidden="true">
            <span className="orbit__ring orbit__ring--1" />
            <span className="orbit__ring orbit__ring--2" />
            <span className="orbit__node orbit__node--1" />
            <span className="orbit__node orbit__node--2" />
            <span className="orbit__node orbit__node--3" />
          </div>
          <CodeWindow />
          <div className="float-chip float-chip--top" aria-hidden="true">
            <Icon name="bolt" size={14} /> automation.run()
          </div>
          <div className="float-chip float-chip--bottom" aria-hidden="true">
            <Icon name="spark" size={14} /> model.predict()
          </div>
        </div>
      </div>

      <div className="container">
        <ul className="highlights" aria-label="Destaques">
          {profile.highlights.map((h) => (
            <li key={h.label}>
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <a href="#sobre" className="scroll-cue" aria-label="Rolar para a seção Sobre">
        <span />
      </a>
    </section>
  )
}
