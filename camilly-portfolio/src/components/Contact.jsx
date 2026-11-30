import { useState } from 'react'
import { profile } from '../data/profile'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'
import Icon from './Icons'

export default function Contact() {
  const { github, githubUser, linkedin, email } = profile.links
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard indisponível — o link mailto continua funcionando */
    }
  }

  // Botão principal: e-mail se configurado; caso contrário, LinkedIn.
  const primary = email
    ? { href: `mailto:${email}`, label: 'Enviar e-mail', icon: 'mail', external: false }
    : linkedin
      ? { href: linkedin, label: 'Falar comigo no LinkedIn', icon: 'linkedin', external: true }
      : { href: github, label: 'Ver meu GitHub', icon: 'github', external: true }

  const channels = [
    { key: 'github', label: 'GitHub', value: `github.com/${githubUser}`, href: github, icon: 'github' },
    linkedin && { key: 'linkedin', label: 'LinkedIn', value: 'Camilly Vitória de Almeida', href: linkedin, icon: 'linkedin' },
    email && { key: 'email', label: 'E-mail', value: email, href: `mailto:${email}`, icon: 'mail' },
  ].filter(Boolean)

  return (
    <section className="section section--contact" id="contato" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact card">
          <div className="contact__glow" aria-hidden="true" />
          <SectionHeader index="05" eyebrow="Contato" id="contact-title" title="Vamos construir algo juntos?" />
          <p className="contact__text">
            Estou aberta a oportunidades como Desenvolvedora de Software, Full Stack e de Sistemas. Se você tem um
            desafio envolvendo desenvolvimento, automação ou integração de sistemas, vamos conversar.
          </p>

          <div className="contact__actions">
            <a
              className="btn btn--primary btn--lg"
              href={primary.href}
              {...(primary.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon name={primary.icon} size={18} /> {primary.label}
            </a>
            {email && (
              <button className="btn btn--ghost btn--lg" onClick={copyEmail}>
                <Icon name={copied ? 'check' : 'copy'} size={18} /> {copied ? 'E-mail copiado' : 'Copiar e-mail'}
              </button>
            )}
          </div>

          <ul className="contact__channels">
            {channels.map((c) => (
              <li key={c.key}>
                <a
                  href={c.href}
                  className="channel"
                  {...(c.key !== 'email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="channel__icon">
                    <Icon name={c.icon} size={20} />
                  </span>
                  <span className="channel__text">
                    <span className="channel__label">{c.label}</span>
                    <span className="channel__value">{c.value}</span>
                  </span>
                  <Icon name="arrowUpRight" size={18} className="channel__arrow" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
