import { Suspense } from 'react'
import { getGithubContributions } from '../../lib/github-contributions'
import { ErrorBoundary } from '../ErrorBoundary'
import { GitHubContributions, GitHubContributionsFallback } from './github-contribution'

const GITHUB_USERNAME = 'akiidjk'

export function GithubActivity() {
  const contributions = getGithubContributions(GITHUB_USERNAME)

  return (
    <section id="github" aria-label="GitHub activity" className="activity">
      <div>
        <small>[ GitHub activity ]</small>
        <a href={`https://github.com/${GITHUB_USERNAME}`}>@{GITHUB_USERNAME} ↗</a>
      </div>
      <div className="min-w-0">
        <ErrorBoundary>
          <Suspense fallback={<GitHubContributionsFallback />}>
            <GitHubContributions contributions={contributions} />
          </Suspense>
        </ErrorBoundary>
      </div>
    </section>
  )
}
