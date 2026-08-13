import TechnologyBadge from '../../common/TechnologyBadge/TechnologyBadge'

import styles from './SkillGroup.module.css'

function SkillGroup({ skillGroup }) {
  return (
    <article className={styles.card}>
      <h3>{skillGroup.title}</h3>

      <p>
        {skillGroup.description}
      </p>

      <div className={styles.technologies}>
        {skillGroup.technologies.map(
          (technology) => (
            <TechnologyBadge
              key={technology}
              technology={technology}
            />
          ),
        )}
      </div>
    </article>
  )
}

export default SkillGroup