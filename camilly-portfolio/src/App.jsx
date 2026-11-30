import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Stack from './components/Stack'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Statement from './components/Statement'
import Intro from './components/Intro'
import InteractiveBackground from './components/InteractiveBackground'
import { useMagnetic } from './hooks/useMagnetic'

export default function App() {
  useMagnetic()
  return (
    <>
      <Intro />
      <InteractiveBackground />
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Statement />
        <About />
        <Experience />
        <Projects />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
