import { experience } from '@/data/profile'
import SplitText from './SplitText'

export default function Experience() {
  return (
    <section id="experiencia" data-wipe aria-labelledby="exp-title" className="section wrap bg-areia">
      <h2 id="exp-title" data-split-reveal className="display text-[clamp(2.75rem,8vw,8.5rem)]"><SplitText text="Experiência" /></h2>
      <ol className="mt-16 md:mt-24">
        {experience.map((e) => (
          <li key={e.company} data-par-row className="grid gap-4 border-t border-negro/20 py-10 md:grid-cols-12 md:gap-6 md:py-14">
            <p className="tabular-nums text-negro/65 md:col-span-3">{e.period}</p>
            <div className="md:col-span-4">
              <h3 data-split-reveal className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none tracking-tight"><SplitText text={e.company} /></h3>
              <p className="mt-3 text-lg">{e.role}</p>
            </div>
            <div className="md:col-span-5">
              <p className="max-w-[56ch] leading-relaxed text-negro/85">{e.summary}</p>
              <ul className="mt-5 space-y-3">
                {e.highlights.map((h) => (
                  <li key={h} className="flex max-w-[56ch] gap-3 leading-relaxed text-negro/75">
                    <span className="mt-[11px] h-px w-4 shrink-0 bg-barrento" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
