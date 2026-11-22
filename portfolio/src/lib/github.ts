import snapshotRepos from '../data/repos.snapshot.json'
import { GITHUB_USER } from '../data/profile'

export type Repo = {
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  topics: string[]
  updated_at: string
  created_at: string
  fork: boolean
  archived: boolean
  size: number
  open_issues_count: number
}

export type GithubUser = {
  login: string
  name: string | null
  avatar_url: string
  bio: string | null
  public_repos: number
  followers: number
  following: number
  location: string | null
  blog: string | null
  created_at: string
  html_url: string
}

export type GithubData = {
  user: GithubUser
  repos: Repo[]
  live: boolean
  error: string | null
  fetchedAt: number
}

const API = 'https://api.github.com'
const CACHE_KEY = `wl99:github:v3:${GITHUB_USER}`
const CACHE_TTL = 30 * 60 * 1000 // 30 minutes

/** Saved values so the first paint is never empty, even offline. */
export const fallbackUser: GithubUser = {
  login: GITHUB_USER,
  name: 'WerList99',
  avatar_url: 'https://avatars.githubusercontent.com/u/245860205?v=4',
  bio: 'Firefox extension maker, Python desktop app developer and tech blogger.',
  public_repos: 39,
  followers: 3,
  following: 8,
  location: 'Morocco',
  blog: 'werlist99.blogspot.com',
  created_at: '2025-11-24T11:41:14Z',
  html_url: `https://github.com/${GITHUB_USER}`,
}

export const snapshot: GithubData = {
  user: fallbackUser,
  repos: (snapshotRepos as unknown as Repo[]).filter((repo) => !repo.fork),
  live: false,
  error: null,
  fetchedAt: 0,
}

type CacheShape = { at: number; user: GithubUser; repos: Repo[] }

function readCache(): CacheShape | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CacheShape
    if (!parsed?.at || Date.now() - parsed.at > CACHE_TTL) return null
    if (!Array.isArray(parsed.repos) || parsed.repos.length === 0) return null
    return parsed
  } catch {
    return null
  }
}

function writeCache(user: GithubUser, repos: Repo[]) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), user, repos }))
  } catch {
    /* storage can be full or blocked — cache is a nice-to-have */
  }
}

async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) {
    if (res.status === 403 || res.status === 429) {
      throw new Error('GitHub API rate limit reached')
    }
    throw new Error(`GitHub API responded with ${res.status}`)
  }
  return (await res.json()) as T
}

export async function fetchGithubData(signal?: AbortSignal): Promise<GithubData> {
  const cached = readCache()
  if (cached) {
    return { user: cached.user, repos: cached.repos, live: true, error: null, fetchedAt: cached.at }
  }

  try {
    const [user, repos] = await Promise.all([
      getJson<GithubUser>(`/users/${GITHUB_USER}`, signal),
      getJson<Repo[]>(`/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, signal),
    ])
    const own = repos
      .filter((repo) => !repo.fork)
      .map((repo) => ({ ...repo, topics: repo.topics ?? [] }))
    if (own.length === 0) throw new Error('No public repositories returned')
    writeCache(user, own)
    return { user, repos: own, live: true, error: null, fetchedAt: Date.now() }
  } catch (error) {
    if (signal?.aborted) throw error
    return {
      ...snapshot,
      error: error instanceof Error ? error.message : 'GitHub API unavailable',
    }
  }
}

export function totalStars(repos: Repo[]): number {
  return repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)
}

export function totalForks(repos: Repo[]): number {
  return repos.reduce((sum, repo) => sum + repo.forks_count, 0)
}

export type LanguageSlice = { name: string; count: number; color: string }

const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#3776AB',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  HTML: '#E34F26',
  CSS: '#1572B6',
  Shell: '#89E051',
  PHP: '#777BB4',
  Batchfile: '#C1F12E',
  PowerShell: '#012456',
  C: '#555555',
  'C++': '#F34B7D',
  Java: '#B07219',
  Rust: '#DEA584',
  Go: '#00ADD8',
  Vue: '#41B883',
  Ruby: '#701516',
  'C#': '#178600',
  Lua: '#000080',
  Dockerfile: '#384D54',
}

export function languageColor(name: string | null): string {
  if (!name) return '#8B949E'
  return LANGUAGE_COLORS[name] ?? '#8B949E'
}

export function languageBreakdown(repos: Repo[]): LanguageSlice[] {
  const counts = new Map<string, number>()
  for (const repo of repos) {
    if (!repo.language) continue
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count, color: languageColor(name) }))
    .sort((a, b) => b.count - a.count)
}

const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 3600_000],
  ['month', 30 * 24 * 3600_000],
  ['week', 7 * 24 * 3600_000],
  ['day', 24 * 3600_000],
  ['hour', 3600_000],
  ['minute', 60_000],
]

export function timeAgo(iso: string): string {
  const then = new Date(iso).getTime()
  if (Number.isNaN(then)) return 'recently'
  const diff = then - Date.now()
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  for (const [unit, ms] of RELATIVE_UNITS) {
    if (Math.abs(diff) >= ms || unit === 'minute') {
      return formatter.format(Math.round(diff / ms), unit)
    }
  }
  return 'just now'
}

export function shortDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(date)
}
