import { stack } from '@/data/profile'
import MotionSplit from './fx/MotionSplit'

/** Sala 5 — Stack enxuta. */
export default function Stack() {
  return (
    <section id="stack" data-room="5" aria-labelledby="stack-title" className="section wrap relative">
      <div data-depth className="grid gap-10 border-t border-espuma/15 pt-14 md:grid-cols-12 md:gap-6">
        <h2 id="stack-title" className="display text-[clamp(2.5rem,5vw,5rem)] md:col-span-4"><MotionSplit text="Stack" /></h2>
        <dl className="grid gap-8 sm:grid-cols-2 md:col-span-8 md:gap-x-6 md:gap-y-12">
          {stack.map((g) => (
            <div key={g.group}>
              <dt className="text-barrento-claro">{g.group}</dt>
              <dd className="mt-2 font-display text-[clamp(1.35rem,2.2vw,2rem)] font-semibold leading-snug tracking-tight">
                {g.items.join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
