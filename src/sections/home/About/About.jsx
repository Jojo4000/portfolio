import SectionHeader from '../../../components/common/SectionHeader/SectionHeader'

import { profile } from '../../../data/profile'

import styles from './About.module.css'

function About() {
  return (
    <section
      id="about"
      className="home-section"
    >
      <div className="container">
        <SectionHeader
          eyebrow="About"
          title="A little about me"
          description="My background, current direction and approach to software development."
        />

        <div className={styles.layout}>
          <div className={styles.content}>
            {profile.about.map(
              (paragraph) => (
                <p key={paragraph}>
                  {paragraph}
                </p>
              ),
            )}
          </div>

          <aside
            className={styles.highlights}
            aria-label="Profile highlights"
          >
            {profile.highlights.map(
              (highlight) => (
                <div
                  key={highlight.label}
                  className={styles.highlight}
                >
                  <span>
                    {highlight.label}
                  </span>

                  <strong>
                    {highlight.value}
                  </strong>
                </div>
              ),
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}

export default About