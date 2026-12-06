import { profile } from '@/data/profile'

const items = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#contato', label: 'Contato' },
]

/** Navegação fixa com mix-blend: fica legível tanto sobre Areia quanto sobre Negro. */
export default function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 mix-blend-difference text-espuma">
      <nav className="wrap flex items-center justify-between py-5" aria-label="Principal">
        <a href="#topo" className="pointer-events-auto font-display text-lg font-semibold tracking-tight">
          {profile.brand}
        </a>
        <ul className="pointer-events-auto flex gap-5 text-sm md:gap-8 md:text-base">
          {items.map((i) => (
            <li key={i.href}>
              <a href={i.href} className="ulink">{i.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
