"use client"

import useSWR from "swr"
import { ArrowUpRight, GitFork, Github, Star } from "lucide-react"

type GitHubRepository = {
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  topics: string[]
  fork: boolean
  archived: boolean
}

const username = "zile-sec"
const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
})

async function fetchRepositories(url: string): Promise<GitHubRepository[]> {
  const response = await fetch(url)
  if (!response.ok) throw new Error("Unable to fetch GitHub projects")
  return (await response.json()) as GitHubRepository[]
}

function safeExternalUrl(value: string | null): string | null {
  if (!value) return null

  try {
    const url = new URL(value)
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null
  } catch {
    return null
  }
}

export function GitHubProjectsSection() {
  const { data: repositories, error, isLoading } = useSWR<GitHubRepository[]>("/api/github/projects", fetchRepositories, {
    revalidateOnFocus: false,
  })

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative scroll-mt-28 py-16">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800 dark:text-emerald-300">
            From GitHub · @zile-sec
          </p>
          <h2 id="projects-title" className="text-4xl font-bold text-gradient-blue-green">
            Projects
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
            Public repositories, kept current from GitHub. New projects appear here automatically.
          </p>
        </div>
        <a
          href={`https://github.com/${username}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-sm border border-slate-400 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-slate-950/80 dark:text-white"
        >
          <Github aria-hidden="true" className="size-4" />
          All repositories
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>

      {isLoading && !repositories ? (
        <p role="status" aria-live="polite" className="rounded-sm border border-slate-200 bg-white/80 p-5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200">
          Loading public GitHub projects…
        </p>
      ) : error && !repositories ? (
        <p role="status" className="rounded-sm border border-slate-200 bg-white/80 p-5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200">
          GitHub projects are temporarily unavailable. Visit the profile to browse the latest repositories.
        </p>
      ) : !repositories?.length ? (
        <p role="status" className="rounded-sm border border-slate-200 bg-white/80 p-5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200">
          No public projects are available yet.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {repositories.map((repository) => {
            const repositoryUrl = safeExternalUrl(repository.html_url)
            const homepageUrl = safeExternalUrl(repository.homepage)

            return (
              <li key={repository.name} className="flex min-h-56 flex-col border border-slate-200 bg-white/85 p-5 transition-colors hover:border-emerald-500/60 dark:border-slate-700 dark:bg-slate-950/75">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="break-all text-lg font-bold text-slate-900 dark:text-white">{repository.name}</h3>
                  {repository.language && (
                    <span className="shrink-0 rounded-sm border border-blue-500/25 bg-blue-500/10 px-2 py-1 text-xs font-medium text-blue-800 dark:text-blue-200">
                      {repository.language}
                    </span>
                  )}
                </div>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {repository.description || "No description has been added on GitHub yet."}
                </p>
                {repository.topics.length > 0 && (
                  <ul aria-label={`${repository.name} topics`} className="mt-3 flex flex-wrap gap-2">
                    {repository.topics.slice(0, 4).map((topic) => (
                      <li key={topic} className="rounded-sm bg-emerald-500/10 px-2 py-1 text-xs text-emerald-900 dark:text-emerald-200">
                        {topic}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1" aria-label={`${repository.stargazers_count} stars`}>
                    <Star aria-hidden="true" className="size-3.5" /> {repository.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1" aria-label={`${repository.forks_count} forks`}>
                    <GitFork aria-hidden="true" className="size-3.5" /> {repository.forks_count}
                  </span>
                  <time dateTime={repository.updated_at}>
                    Updated {dateFormatter.format(new Date(repository.updated_at))}
                  </time>
                </div>
                {repositoryUrl && (
                  <div className="mt-4 flex gap-4 text-sm font-semibold">
                    <a
                      href={repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-800 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-blue-300 dark:hover:text-emerald-300"
                    >
                      Source <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                    {homepageUrl && (
                      <a
                        href={homepageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-blue-800 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-blue-300 dark:hover:text-emerald-300"
                      >
                        Live site <ArrowUpRight aria-hidden="true" className="size-4" />
                      </a>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Repository details refresh every 15 minutes. Only public, non-forked repositories are shown.</p>
    </section>
  )
}
