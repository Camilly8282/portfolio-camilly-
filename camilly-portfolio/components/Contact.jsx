import { profile } from '@/data/profile'
import Magnetic from './fx/Magnetic'
import MotionSplit from './fx/MotionSplit'

/** A saída: e-mail gigante, GitHub, LinkedIn e o WhatsApp com o número real informado por ela. */

export default function Contact() {
  const { email, github, githubLabel, linkedin, whatsapp, whatsappMessage } = profile.links
  const wa = whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}` : ''
  return (
    <section id="contato" data-room="6" aria-labelledby="contact-title" className="section relative text-espuma">
      <div data-depth="in" className="wrap">
        <h2 id="contact-title" className="max-w-[24ch] text-xl text-espuma/75 md:text-2xl">
          Tem um processo que ainda depende de alguém copiando dados? Vamos conversar.
        </h2>
        <a
          href={`mailto:${email}`}
          aria-label={`Enviar e-mail para ${email}`}
          className="group mt-10 inline-block max-w-full break-words font-display text-[clamp(2.1rem,5.4vw,7rem)] font-bold leading-[0.95] tracking-[-0.04em]"
        >
          <span className="bg-[linear-gradient(var(--color-barrento-claro),var(--color-barrento-claro))] bg-[length:0%_4px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-400 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_4px] group-focus-visible:bg-[length:100%_4px]">
            <MotionSplit text={email.split('@')[0]} stagger={0.02} />
            <wbr />
            <MotionSplit text={`@${email.split('@')[1]}`} stagger={0.02} delay={0.2} />
          </span>
        </a>

        <div className="mt-16 flex flex-col gap-8 border-t border-espuma/15 pt-10 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-col gap-3 text-lg md:flex-row md:gap-10">
            <li><Magnetic><a href={github} target="_blank" rel="noreferrer" className="ulink">GitHub: {githubLabel}</a></Magnetic></li>
            <li><Magnetic><a href={linkedin} target="_blank" rel="noreferrer" className="ulink">LinkedIn: Camilly Almeida</a></Magnetic></li>
          </ul>
          {wa && (
            <Magnetic strength={12} className="self-start">
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 self-start rounded-full bg-barrento-claro px-7 py-4 text-lg font-semibold text-negro transition-colors duration-300 hover:bg-espuma"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
              </svg>
              Falar no WhatsApp
            </a>
            </Magnetic>
          )}
        </div>

        <footer className="mt-24 flex flex-col justify-between gap-2 text-sm text-espuma/50 md:flex-row">
          <p>{profile.brand}, {profile.location}</p>
          <p>Feito com Next.js, GSAP, Lenis, Framer Motion e Three.js.</p>
        </footer>
      </div>
    </section>
  )
}
