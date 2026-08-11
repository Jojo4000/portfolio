import { Link } from 'react-router'

import styles from './Hero.module.css'

function Hero() {
  return (
    <section
      id="home"
      className={styles.hero}
    >
      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>
          Computer Engineering Student
        </p>

        <h1>
          Hi, I'm
          {' '}
          <span>João Fernandes Carvalho</span>
        </h1>

        <h2>
          Backend-focused developer
          <br />
          with full-stack foundations.
        </h2>

        <p className={styles.description}>
          I build practical and well-structured
          software solutions using C#, .NET,
          Python, SQL, React and JavaScript.
        </p>

        <div className={styles.actions}>
          <Link
            className={styles.primaryButton}
            to="/projects"
          >
            View Projects
          </Link>

          <a
            className={styles.secondaryButton}
            href="#contact"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero