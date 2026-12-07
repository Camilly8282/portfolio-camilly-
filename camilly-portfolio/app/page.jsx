import Loader from '@/components/Loader'
import SmoothScroll from '@/components/SmoothScroll'
import Nav from '@/components/Nav'
import Film from '@/components/Film'
import Featured from '@/components/Featured'
import ProjectIndex from '@/components/ProjectIndex'
import Experience from '@/components/Experience'
import Traits from '@/components/Traits'
import Stack from '@/components/Stack'
import Contact from '@/components/Contact'
import SceneFX from '@/components/SceneFX'
import Tunnel from '@/components/Tunnel'

export default function Home() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <Nav />
      <SceneFX />
      <Tunnel />
      <main className="relative z-10">
        <Film />
        <Featured />
        <ProjectIndex />
        <Experience />
        <Traits />
        <Stack />
        <Contact />
      </main>
    </>
  )
}
