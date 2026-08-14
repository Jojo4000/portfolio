import {
  Link,
  useParams,
} from 'react-router'

import TechnologyBadge from '../../components/common/TechnologyBadge/TechnologyBadge'
import GitHubRepoMeta from '../../components/projects/GitHubRepoMeta/GitHubRepoMeta'

import {
  getProjectBySlug,
} from '../../data/projects'

import {
  GITHUB_USERNAME,
} from '../../config/github'

import useDocumentTitle from '../../hooks/useDocumentTitle'
import useGitHubRepositories from '../../hooks/useGitHubRepositories'

import styles from './ProjectDetailPage.module.css'

function ProjectDetailPage() {
  const { projectSlug } = useParams()

  const project =
    getProjectBySlug(projectSlug)

  useDocumentTitle(
    project
      ? `${project.title} | João Fernandes Carvalho`
      : 'Project Not Found | João Fernandes Carvalho',
  )

  const {
    repositoriesByName,
    isLoading: isGitHubLoading,
  } = useGitHubRepositories(
    GITHUB_USERNAME,
  )

  if (!project) {
    return (
      <main className={styles.notFound}>
        <div className="container">
          <p className={styles.eyebrow}>
            404
          </p>

          <h1>
            Project not found
          </h1>

          <p>
            The requested project does not
            exist or is no longer available.
          </p>

          <Link to="/projects">
            ← Back to Projects
          </Link>
        </div>
      </main>
    )
  }

  const githubRepository =
    project.githubRepoName
      ? repositoriesByName[
          project
            .githubRepoName
            .toLowerCase()
        ]
      : null

  const repositoryUrl =
    githubRepository?.url ??
    project.repositoryUrl

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <Link
            className={styles.back}
            to="/projects"
          >
            ← Back to Projects
          </Link>

          <div className={styles.meta}>
            <span>
              {project.status}
            </span>
          </div>

          <h1>
            {project.title}
          </h1>

          <p className={styles.summary}>
            {project.summary}
          </p>

          <GitHubRepoMeta
            repository={githubRepository}
            isLoading={isGitHubLoading}
          />

          <div className={styles.actions}>
            <a
              className={styles.primaryButton}
              href={repositoryUrl}
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </a>

            {project.liveUrl && (
              <a
                className={
                  styles.secondaryButton
                }
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>
            )}
          </div>
        </div>
      </section>

      <div
        className={`container ${styles.content}`}
      >
        <section>
          <h2>
            Overview
          </h2>

          {project.description.map(
            (paragraph) => (
              <p key={paragraph}>
                {paragraph}
              </p>
            ),
          )}
        </section>

        <section>
          <h2>
            Main Features
          </h2>

          <ul className={styles.features}>
            {project.features.map(
              (feature) => (
                <li key={feature}>
                  {feature}
                </li>
              ),
            )}
          </ul>
        </section>

        <section>
          <h2>
            Technologies
          </h2>

          <div className={styles.technologies}>
            {project.technologies.map(
              (technology) => (
                <TechnologyBadge
                  key={technology}
                  technology={technology}
                />
              ),
            )}
          </div>
        </section>

        {project.architecture && (
          <section>
            <h2>
              Architecture
            </h2>

            <p>
              {project.architecture}
            </p>
          </section>
        )}
      </div>
    </main>
  )
}

export default ProjectDetailPage