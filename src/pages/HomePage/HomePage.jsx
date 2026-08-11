import Hero from '../../sections/home/Hero/Hero'
import About from '../../sections/home/About/About'
import Skills from '../../sections/home/Skills/Skills'
import FeaturedProjects from '../../sections/home/FeaturedProjects/FeaturedProjects'
import Education from '../../sections/home/Education/Education'
import Contact from '../../sections/home/Contact/Contact'

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Education />
      <Contact />
    </main>
  )
}

export default HomePage