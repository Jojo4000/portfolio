import { Link } from 'react-router'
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

      <section aria-label="Developer Lab" style={{ maxWidth: '1100px', margin: '0 auto 36px', padding: '20px 24px' }}>
        <p style={{ marginBottom: 8 }}>Computação Gráfica · Interactive Engineering Portfolio</p>
        <Link to="/experience" style={{ display: 'inline-block', padding: '12px 18px', border: '1px solid currentColor', borderRadius: 8, fontWeight: 600, textDecoration: 'underline' }}>Explorar Developer Lab em 3D →</Link>
      </section>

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