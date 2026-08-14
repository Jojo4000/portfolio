import {
  useEffect,
  useMemo,
  useState,
} from 'react'

import {
  fetchGitHubRepositories,
} from '../services/githubApi'

const CACHE_DURATION =
  10 * 60 * 1000

function getCacheKey(username) {
  return `github-repositories-${username}`
}

function readCache(username) {
  try {
    const cachedValue =
      sessionStorage.getItem(
        getCacheKey(username),
      )

    if (!cachedValue) {
      return null
    }

    const cached =
      JSON.parse(cachedValue)

    const isExpired =
      Date.now() - cached.timestamp >
      CACHE_DURATION

    if (isExpired) {
      sessionStorage.removeItem(
        getCacheKey(username),
      )

      return null
    }

    return cached.repositories
  } catch {
    return null
  }
}

function writeCache(
  username,
  repositories,
) {
  try {
    sessionStorage.setItem(
      getCacheKey(username),

      JSON.stringify({
        timestamp: Date.now(),
        repositories,
      }),
    )
  } catch {
    // The application can continue
    // without browser storage.
  }
}

function createInitialState(username) {
  const cachedRepositories =
    readCache(username)

  return {
    repositories:
      cachedRepositories ?? [],

    isLoading:
      !cachedRepositories,

    error: null,
  }
}

function useGitHubRepositories(username) {
  const [
    state,
    setState,
  ] = useState(
    () => createInitialState(username),
  )

  const {
    repositories,
    isLoading,
    error,
  } = state

  useEffect(() => {
    const cachedRepositories =
      readCache(username)

    if (cachedRepositories) {
      return undefined
    }

    const controller =
      new AbortController()

    async function loadRepositories() {
      try {
        const result =
          await fetchGitHubRepositories(
            username,
            controller.signal,
          )

        if (controller.signal.aborted) {
          return
        }

        writeCache(
          username,
          result,
        )

        setState({
          repositories: result,
          isLoading: false,
          error: null,
        })
      } catch (requestError) {
        if (
          requestError.name ===
          'AbortError'
        ) {
          return
        }

        setState((currentState) => ({
          ...currentState,
          isLoading: false,
          error: requestError,
        }))
      }
    }

    loadRepositories()

    return () => {
      controller.abort()
    }
  }, [username])

  const repositoriesByName =
    useMemo(
      () =>
        Object.fromEntries(
          repositories.map(
            (repository) => [
              repository.name.toLowerCase(),
              repository,
            ],
          ),
        ),

      [repositories],
    )

  return {
    repositories,
    repositoriesByName,
    isLoading,
    error,
  }
}

export default useGitHubRepositories