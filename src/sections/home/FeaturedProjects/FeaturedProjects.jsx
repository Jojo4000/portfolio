import { Link } from 'react-router'

import ProjectCard from '../../../components/projects/ProjectCard/ProjectCard'

import { projects } from '../../../data/projects'

import styles from './FeaturedProjects.module.css'

function FeaturedProjects() {
  const featuredProjects =
    projects.filter(
      (project) => project.featured,
    )

  return (
    <section
      id="featured-projects"
      className="home-section"
    >
      <div className="container">
        <div className={styles.heading}>
          <div>
            <h2 className="section-title">
              Featured Projects
            </h2>

            <p className="section-description">
              A selection of projects that
              represent my current software
              development work.
            </p>
          </div>

          <Link
            className={styles.viewAll}
            to="/projects"
          >
            View all projects →
          </Link>
        </div>

        <div className={styles.grid}>
          {featuredProjects.map(
            (project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ),
          )}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects