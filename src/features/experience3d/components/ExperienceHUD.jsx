import { Link } from 'react-router'
import { projects } from '../../../data/projects.js'
import { STATIONS } from '../data/stations.js'
import styles from '../Experience3D.module.css'

export default function ExperienceHUD({ selected, onSelect, moving }) {
  const current = projects.find(project => project.id === selected)
  return (
    <>
      <aside className={styles.hud} aria-label="Estações da bancada">
        {STATIONS.map(station => {
          const project = projects.find(item => item.id === station.projectId)
          const active = selected === station.projectId
          return (
            <article className={styles.station} data-station={station.projectId} data-selected={active} key={station.projectId}>
              <span className={styles.stationLabel}>{station.label}</span>
              <div className={styles.stationIndex} aria-hidden="true">{station.label.slice(0,2)}</div>
              <h2>{project?.shortTitle ?? station.projectId}</h2>
              {project && <p>{project.summary}</p>}
              <button type="button" className={styles.control} aria-pressed={active} onClick={() => onSelect(station.projectId)}>{active ? 'Estação selecionada' : 'Explorar estação'}</button>
              {project && <Link className={styles.classicLink} to={`/projects/${project.slug}`}>Ver projeto clássico ↗</Link>}
            </article>
          )
        })}
      </aside>
      {current && <section className={styles.details} aria-label="Informação complementar da estação">
        <span className={styles.stationLabel}>{moving ? 'A APROXIMAR' : 'ESTAÇÃO ATIVA'}</span>
        <h2>{current.title}</h2>
        <p>{current.architecture}</p>
        <p>{current.technologies.join(' · ')}</p>
        <Link to={`/projects/${current.slug}`}>Consultar projeto completo ↗</Link>
      </section>}
    </>
  )
}
