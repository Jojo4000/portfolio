import { useState } from 'react'

import ProjectCard from '../../components/projects/ProjectCard/ProjectCard'
import ProjectFilter from '../../components/projects/ProjectFilter/ProjectFilter'

import {
  projectFilters,
  projects,
} from '../../data/projects'

import {
  GITHUB_USERNAME,
} from '../../config/github'

import useDocumentTitle from '../../hooks/useDocumentTitle'
import useGitHubRepositories from '../../hooks/useGitHubRepositories'

import styles from './ProjectsPage.module.css'

function ProjectsPage() {
  useDocumentTitle(
    'Projects | João Fernandes Carvalho',
  )

  const [
    activeFilter,
    setActiveFilter,
  ] = useState('All')

  const {
    repositoriesByName,
    isLoading: isGitHubLoading,
    error: githubError,
  } = useGitHubRepositories(
    GITHUB_USERNAME,
  )

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (project) =>
            project.filterTags.includes(
              activeFilter,
            ),
        )

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>
            Portfolio
          </p>

          <h1>
            Projects
          </h1>

          <p className={styles.description}>
            A selection of software projects
            focused on data, Python, backend
            development, problem solving and
            practical applications.
          </p>
        </div>
      </section>

      <section className={styles.projects}>
        <div className="container">
          <div className={styles.toolbar}>
            <ProjectFilter
              filters={projectFilters}
              activeFilter={activeFilter}
              onFilterChange={
                setActiveFilter
              }
            />

            <span className={styles.count}>
              {visibleProjects.length}
              {' '}
              {visibleProjects.length === 1
                ? 'project'
                : 'projects'}
            </span>
          </div>

          {githubError && (
            <p className={styles.githubNotice}>
              Live GitHub metadata is
              temporarily unavailable.
              Portfolio data is still
              available.
            </p>
          )}

          <div className={styles.grid}>
            {visibleProjects.map(
              (project) => {
                const githubRepository =
                  project.githubRepoName
                    ? repositoriesByName[
                        project
                          .githubRepoName
                          .toLowerCase()
                      ]
                    : null

                return (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    githubRepository={
                      githubRepository
                    }
                    isGitHubLoading={
                      isGitHubLoading
                    }
                  />
                )
              },
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

export default ProjectsPage