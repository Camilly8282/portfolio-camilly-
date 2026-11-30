import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Desenvolvido com React + Vite.
        </p>
        <a href="#inicio" className="footer__top">
          Voltar ao topo ↑
        </a>
      </div>
    </footer>
  )
}
