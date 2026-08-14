import { Link } from 'react-router'

import TechnologyBadge from '../../common/TechnologyBadge/TechnologyBadge'
import GitHubRepoMeta from '../GitHubRepoMeta/GitHubRepoMeta'

import styles from './ProjectCard.module.css'

function ProjectCard({
  project,
  githubRepository,
  isGitHubLoading = false,
}) {
  const repositoryUrl =
    githubRepository?.url ??
    project.repositoryUrl

  return (
    <article className={styles.card}>
      <div className={styles.visual}>
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt=""
          />
        ) : (
          <span className={styles.visualLabel}>
            {project.shortTitle}
          </span>
        )}

        <span className={styles.status}>
          {project.status}
        </span>
      </div>

      <div className={styles.content}>
        <h3>
          {project.title}
        </h3>

        <p>
          {project.summary}
        </p>

        <div
          className={styles.technologies}
          aria-label="Technologies"
        >
          {project.technologies.map(
            (technology) => (
              <TechnologyBadge
                key={technology}
                technology={technology}
              />
            ),
          )}
        </div>

        <GitHubRepoMeta
          repository={githubRepository}
          isLoading={isGitHubLoading}
        />

        <div className={styles.actions}>
          <Link
            className={styles.detailsLink}
            to={`/projects/${project.slug}`}
          >
            View Project
          </Link>

          <a
            className={styles.repositoryLink}
            href={repositoryUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard