import SectionHeader from '../../../components/common/SectionHeader/SectionHeader'
import EducationCard from '../../../components/education/EducationCard/EducationCard'

import { education } from '../../../data/education'

import styles from './Education.module.css'

function Education() {
  return (
    <section
      id="education"
      className="home-section"
    >
      <div className="container">
        <SectionHeader
          eyebrow="Education"
          title="Learning and academic background"
          description="My academic path and the computer science foundations supporting my software development work."
        />

        <div className={styles.timeline}>
          {education.map(
            (item) => (
              <EducationCard
                key={item.id}
                item={item}
              />
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export default Education