import Loader from '@/components/Loader'
import SmoothScroll from '@/components/SmoothScroll'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Story from '@/components/Story'
import Featured from '@/components/Featured'
import ProjectIndex from '@/components/ProjectIndex'
import Experience from '@/components/Experience'
import Traits from '@/components/Traits'
import Stack from '@/components/Stack'
import Contact from '@/components/Contact'
import SceneFX from '@/components/SceneFX'

export default function Home() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <Nav />
      <SceneFX />
      <main>
        <Hero />
        <Story />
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
