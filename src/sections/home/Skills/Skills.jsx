import SectionHeader from '../../../components/common/SectionHeader/SectionHeader'
import SkillGroup from '../../../components/skills/SkillGroup/SkillGroup'

import { skillGroups } from '../../../data/skills'

import styles from './Skills.module.css'

function Skills() {
  return (
    <section
      id="skills"
      className="home-section"
    >
      <div className="container">
        <SectionHeader
          eyebrow="Skills"
          title="Technologies and tools"
          description="The technologies I currently use across backend development, data, frontend foundations and software development workflows."
        />

        <div className={styles.grid}>
          {skillGroups.map(
            (skillGroup) => (
              <SkillGroup
                key={skillGroup.id}
                skillGroup={skillGroup}
              />
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export default Skills