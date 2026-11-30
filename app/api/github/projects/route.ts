import { NextResponse } from "next/server"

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

export async function GET() {
  try {
    const response = await fetch(
      "https://api.github.com/users/zile-sec/repos?sort=updated&per_page=100&type=owner",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "zile-sec-portfolio",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        next: { revalidate: 900 },
      },
    )

    if (!response.ok) {
      return NextResponse.json({ error: "GitHub is temporarily unavailable." }, { status: 503 })
    }

    const repositories: unknown = await response.json()
    if (!Array.isArray(repositories)) {
      return NextResponse.json({ error: "GitHub returned an unexpected response." }, { status: 502 })
    }

    const projects = (repositories as GitHubRepository[])
      .filter((repository) => !repository.fork && !repository.archived)
      .map(({ name, description, html_url, homepage, language, stargazers_count, forks_count, updated_at, topics }) => ({
        name,
        description,
        html_url,
        homepage,
        language,
        stargazers_count,
        forks_count,
        updated_at,
        topics: Array.isArray(topics) ? topics : [],
      }))

    return NextResponse.json(projects)
  } catch {
    return NextResponse.json({ error: "GitHub is temporarily unavailable." }, { status: 503 })
  }
}
