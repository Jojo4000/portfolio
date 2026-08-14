import { Link } from 'react-router'

import ProjectCard from '../../../components/projects/ProjectCard/ProjectCard'

import {
  projects,
} from '../../../data/projects'

import {
  GITHUB_USERNAME,
} from '../../../config/github'

import useGitHubRepositories from '../../../hooks/useGitHubRepositories'

import styles from './FeaturedProjects.module.css'

function FeaturedProjects() {
  const featuredProjects =
    projects.filter(
      (project) => project.featured,
    )

  const {
    repositoriesByName,
    isLoading: isGitHubLoading,
  } = useGitHubRepositories(
    GITHUB_USERNAME,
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
              represent my current work in
              Python, data and software
              development.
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
  )
}

export default FeaturedProjects