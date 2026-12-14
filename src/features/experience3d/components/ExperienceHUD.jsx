import { Link } from 'react-router'
import { projects } from '../../../data/projects.js'
import { STATIONS } from '../data/stations.js'
import styles from '../Experience3D.module.css'

export default function ExperienceHUD() {
  return (
    <aside className={styles.hud} aria-label="Estações da bancada">
      {STATIONS.map(station => {
        const project = projects.find(item => item.id === station.projectId)
        return (
          <article className={styles.station} key={station.projectId}>
            <span className={styles.stationLabel}>{station.label}</span>
            <h2>{project?.shortTitle ?? station.projectId}</h2>
            {project && <><p>{project.summary}</p><Link to={`/projects/${project.slug}`}>Ver projeto clássico ↗</Link></>}
          </article>
        )
      })}
    </aside>
  )
}
