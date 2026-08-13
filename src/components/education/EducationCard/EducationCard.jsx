import TechnologyBadge from '../../common/TechnologyBadge/TechnologyBadge'

import styles from './EducationCard.module.css'

function EducationCard({ item }) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div>
          <p className={styles.institution}>
            {item.institution}
          </p>

          <h3>
            {item.qualification}
          </h3>
        </div>

        <span className={styles.period}>
          {item.period}
        </span>
      </div>

      <p className={styles.description}>
        {item.description}
      </p>

      <div className={styles.topics}>
        {item.topics.map(
          (topic) => (
            <TechnologyBadge
              key={topic}
              technology={topic}
            />
          ),
        )}
      </div>
    </article>
  )
}

export default EducationCard