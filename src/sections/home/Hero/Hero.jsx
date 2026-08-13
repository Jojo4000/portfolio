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
          Data & Python-focused developer
          <br />
          with backend and full-stack foundations.
        </h2>

        <p className={styles.description}>
          I build practical, data-driven software
          using Python, SQL, C#, .NET, React and
          JavaScript, with a growing focus on
          data analytics.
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