import Reveal from '../../components/common/Reveal/Reveal'

import Hero from '../../sections/home/Hero/Hero'
import About from '../../sections/home/About/About'
import Skills from '../../sections/home/Skills/Skills'
import FeaturedProjects from '../../sections/home/FeaturedProjects/FeaturedProjects'
import Education from '../../sections/home/Education/Education'
import Contact from '../../sections/home/Contact/Contact'
import useDocumentTitle from '../../hooks/useDocumentTitle'

function HomePage() {
  useDocumentTitle(
    'João Fernandes Carvalho | Data & Python Portfolio')
  return (
    <main>
      <Hero />

      <Reveal>
        <About />
      </Reveal>

      <Reveal delay={60}>
        <Skills />
      </Reveal>

      <Reveal delay={80}>
        <FeaturedProjects />
      </Reveal>

      <Reveal delay={80}>
        <Education />
      </Reveal>

      <Reveal delay={80}>
        <Contact />
      </Reveal>
    </main>
  )
}

export default HomePage