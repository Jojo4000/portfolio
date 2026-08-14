import styles from './GitHubRepoMeta.module.css'

function formatDate(date) {
  if (!date) {
    return null
  }

  return new Intl.DateTimeFormat(
    'en',
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    },
  ).format(new Date(date))
}

function GitHubRepoMeta({
  repository,
  isLoading,
}) {
  if (isLoading) {
    return (
      <p className={styles.loading}>
        Loading GitHub data...
      </p>
    )
  }

  if (!repository) {
    return null
  }

  const lastPush =
    formatDate(repository.pushedAt)

  return (
    <div
      className={styles.meta}
      aria-label="GitHub repository information"
    >
      {repository.language && (
        <span>
          {repository.language}
        </span>
      )}

      <span>
        ★ {repository.stars}
      </span>

      <span>
        Forks {repository.forks}
      </span>

      {lastPush && (
        <time
          dateTime={
            repository.pushedAt
          }
        >
          Last push {lastPush}
        </time>
      )}
    </div>
  )
}

export default GitHubRepoMeta