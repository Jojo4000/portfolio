const GITHUB_API_BASE_URL = 'https://api.github.com'

const GITHUB_API_VERSION = '2026-03-10'

function normalizeRepository(repository) {
  return {
    id: repository.id,

    name: repository.name,

    fullName: repository.full_name,

    description: repository.description,

    url: repository.html_url,

    language: repository.language,

    stars: repository.stargazers_count,

    forks: repository.forks_count,

    openIssues:
      repository.open_issues_count,

    topics:
      repository.topics ?? [],

    updatedAt:
      repository.updated_at,

    pushedAt:
      repository.pushed_at,

    archived:
      repository.archived,
  }
}

export async function fetchGitHubRepositories(
  username,
  signal,
) {
  const url =
    `${GITHUB_API_BASE_URL}` +
    `/users/${username}/repos` +
    '?type=owner' +
    '&sort=updated' +
    '&direction=desc' +
    '&per_page=100'

  const response = await fetch(
    url,
    {
      signal,

      headers: {
        Accept:
          'application/vnd.github+json',

        'X-GitHub-Api-Version':
          GITHUB_API_VERSION,
      },
    },
  )

  if (!response.ok) {
    const remaining =
      response.headers.get(
        'x-ratelimit-remaining',
      )

    if (
      response.status === 403 &&
      remaining === '0'
    ) {
      throw new Error(
        'GitHub API rate limit reached.',
      )
    }

    throw new Error(
      `GitHub API request failed: ${response.status}`,
    )
  }

  const repositories =
    await response.json()

  return repositories.map(
    normalizeRepository,
  )
}