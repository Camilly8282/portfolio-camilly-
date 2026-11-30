import { useMemo } from 'react'
import { stack } from '../data/profile'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import Icon from './Icons'

/** Siglas exibidas no selo de cada tecnologia (monogramas próprios, sem logos de marca). */
const TECH_ABBR = {
  Python: 'Py', JavaScript: 'JS', TypeScript: 'TS', 'C#': 'C#', Java: 'Jv', SQL: 'SQL', Kotlin: 'Kt', C: 'C',
  React: 'Re', Angular: 'Ng', Vite: 'Vi', HTML: '</>', 'CSS/SCSS': '{ }',
  'Node.js': 'Nd', Express: 'Ex', Django: 'Dj', '.NET Core': '.N', 'Spring Boot': 'Sp', 'APIs REST': 'API',
  'SQL Server': 'SS', Oracle: 'Or', PostgreSQL: 'Pg', MySQL: 'My', MongoDB: 'Mg', Firebase: 'Fb', Supabase: 'Sb', Prisma: 'Pr',
  'Power BI': 'BI', 'Power Automate': 'PA', 'Power Apps': 'Ap', Excel: 'Xl', ETL: 'ETL',
  'BotCity (RPA)': 'Bot', 'Google Apps Script': 'GS',
  Git: 'Git', GitHub: 'GH', 'GitLab CI/CD': 'CI', Docker: 'Dk', Nginx: 'Nx', Linux: 'Lx', Jest: 'Je',
  'Machine Learning': 'ML', TensorFlow: 'TF', PyTorch: 'PT', OpenCV: 'CV', OCR: 'OCR', 'Visão computacional': 'VC', ESP32: '32',
  'TOTVS RM': 'RM', Protheus: 'Pt', Winthor: 'Wt', Senior: 'Sr',
}
const abbr = (t) => TECH_ABBR[t] || t.replace(/[^A-Za-z0-9]/g, '').slice(0, 2)

function Badge({ name, color }) {
  const a = abbr(name)
  return (
    <span className="tech-badge" style={{ '--c': color }} data-len={a.length > 2 ? 'long' : undefined} aria-hidden="true">
      {a}
    </span>
  )
}

function Marquee({ items, reverse }) {
  const row = [...items, ...items]
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`} aria-hidden="true">
      <div className="marquee__track">
        {row.map((t, i) => (
          <span key={i} className="marquee__item">
            <Badge name={t.name} color={t.color} />
            {t.name}
          </span>
        ))}
      </div>
    </div>
  )
}

function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`)
}

export default function Stack() {
  const unique = useMemo(() => {
    const seen = new Map()
    stack.forEach((g) => g.items.forEach((name) => !seen.has(name) && seen.set(name, { name, color: g.color })))
    return [...seen.values()]
  }, [])
  const half = Math.ceil(unique.length / 2)

  return (
    <section className="section" id="stack" aria-labelledby="stack-title">
      <div className="container">
        <SectionHeader
          index="04"
          eyebrow="Stack tecnológica"
          id="stack-title"
          title="Ferramentas que uso para construir."
          intro={`${unique.length} tecnologias em ${stack.length} áreas — do banco de dados ao chão de fábrica.`}
        />
      </div>

      <div className="marquees">
        <Marquee items={unique.slice(0, half)} />
        <Marquee items={unique.slice(half)} reverse />
      </div>

      <div className="container">
        <div className="stack-grid">
          {stack.map((g, i) => (
            <Reveal key={g.group} delay={i * 70} className="stack-card card" style={{ '--c': g.color }} onPointerMove={spotlight}>
              <div className="stack-card__head">
                <span className="stack-card__icon">
                  <Icon name={g.icon} size={20} />
                </span>
                <h3>{g.group}</h3>
                <span className="stack-card__count">{String(g.items.length).padStart(2, '0')}</span>
              </div>
              <ul className="tech-list">
                {g.items.map((item, j) => (
                  <li key={item} className="tech" style={{ '--j': j }}>
                    <Badge name={item} color={g.color} />
                    <span>{item}</span>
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
