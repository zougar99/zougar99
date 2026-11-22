import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import {
  languageBreakdown,
  languageColor,
  timeAgo,
  type GithubData,
  type Repo,
} from '../lib/github'
import { AlertIcon, ArrowUpRight, ForkIcon, SearchIcon, StarIcon } from './Icons'

type Props = {
  data: GithubData
  loading: boolean
  onRefresh: () => void
}

const FEATURED = new Set([
  'omnisend-pro',
  'MACalypse',
  'Email-IMAP-Checker',
  'traffic-bot',
  'Laser-CNC-Business-App',
  'MailMasterPro',
  'netsecurityscan',
  'TrendPulse-AI',
])

const PAGE = 9
const OTHER = 'Other'

type Filter = 'all' | 'featured' | { language: string }
type Sort = 'stars' | 'recent'

function matchesFilter(repo: Repo, filter: Filter): boolean {
  if (filter === 'all') return true
  if (filter === 'featured') return FEATURED.has(repo.name)
  if (filter.language === OTHER) {
    return Boolean(repo.language) && !['Python', 'JavaScript', 'TypeScript', 'PHP'].includes(repo.language!)
  }
  return repo.language === filter.language
}

export function Projects({ data, loading, onRefresh }: Props) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [sort, setSort] = useState<Sort>('stars')
  const [visible, setVisible] = useState(PAGE)
  const searchRef = useRef<HTMLInputElement>(null)
  const { repos, error, fetchedAt } = data
  const langs = languageBreakdown(repos)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target?.isContentEditable
      if (typing) return
      if (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
        event.preventDefault()
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        window.setTimeout(() => searchRef.current?.focus(), 380)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    setVisible(PAGE)
  }, [query, filter, sort])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const list = repos.filter((repo) => {
      if (!matchesFilter(repo, filter)) return false
      if (!needle) return true
      const haystack = [repo.name, repo.description ?? '', repo.language ?? '', ...repo.topics]
        .join(' ')
        .toLowerCase()
      return haystack.includes(needle)
    })

    return list.sort((a, b) => {
      if (sort === 'recent') {
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      }
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count
      }
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    })
  }, [repos, filter, query, sort])

  const shown = filtered.slice(0, visible)
  const featuredCount = repos.filter((repo) => FEATURED.has(repo.name)).length

  const setLanguageFilter = (language: string) => {
    setFilter((current) => {
      if (typeof current === 'object' && current.language === language) return 'all'
      return { language }
    })
  }

  const isLanguageActive = (language: string) =>
    typeof filter === 'object' && filter.language === language

  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="section__label">02 — projects</span>
            <h2 className="section__title">
              Everything I&apos;ve shipped, <em>live from GitHub</em>.
            </h2>
            <p className="section__sub">
              Search, filter and sort every public repository. No hand-written cards — the data comes straight
              from the GitHub API and is cached for 30 minutes.
            </p>
          </div>
          <div className="toolbar__meta">
            <span>{loading ? 'syncing…' : error ? 'saved snapshot' : 'synced'}</span>
            <button
              className="chip"
              type="button"
              onClick={onRefresh}
              aria-label="Refresh data from GitHub"
            >
              ↻ Refresh
            </button>
          </div>
        </div>

        {error && (
          <div className="data-note" role="status" style={{ marginBottom: 16 }}>
            <AlertIcon />
            <span>
              Live GitHub data is unavailable right now ({error}). Showing the bundled snapshot from the last
              sync — everything below still links to the real repos.
            </span>
          </div>
        )}

        <div className="toolbar reveal">
          <div className="toolbar__row">
            <label className="search">
              <SearchIcon />
              <span className="sr-only">Search projects</span>
              <input
                ref={searchRef}
                type="search"
                placeholder="Search projects, topics, languages…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                autoComplete="off"
                spellCheck={false}
              />
              <span className="search__key" aria-hidden="true">
                /
              </span>
            </label>

            <div className="sort" role="group" aria-label="Sort projects">
              <button
                type="button"
                aria-pressed={sort === 'stars'}
                onClick={() => setSort('stars')}
              >
                ★ Stars
              </button>
              <button
                type="button"
                aria-pressed={sort === 'recent'}
                onClick={() => setSort('recent')}
              >
                ↻ Recent
              </button>
            </div>
          </div>

          <div className="filters">
            <button
              type="button"
              className="chip"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
            >
              All <span className="chip__count">{repos.length}</span>
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={filter === 'featured'}
              onClick={() => setFilter('featured')}
            >
              ✦ Featured <span className="chip__count">{featuredCount}</span>
            </button>
            {langs.slice(0, 5).map((lang) => (
              <button
                key={lang.name}
                type="button"
                className="chip"
                aria-pressed={isLanguageActive(lang.name)}
                onClick={() => setLanguageFilter(lang.name)}
              >
                <span
                  className="dot"
                  style={{ background: lang.color, color: lang.color }}
                  aria-hidden="true"
                />
                {lang.name} <span className="chip__count">{lang.count}</span>
              </button>
            ))}
            <button
              type="button"
              className="chip"
              aria-pressed={isLanguageActive(OTHER)}
              onClick={() => setLanguageFilter(OTHER)}
            >
              Other
            </button>
          </div>

          <div className="toolbar__meta">
            <span>
              {filtered.length} result{filtered.length === 1 ? '' : 's'}
              {query ? ` for “${query}”` : ''}
            </span>
            {fetchedAt > 0 && <span>· updated {timeAgo(new Date(fetchedAt).toISOString())}</span>}
          </div>
        </div>

        <div className="repo-grid">
          {loading && repos.length === 0
            ? Array.from({ length: 6 }).map((_, index) => (
                <div className="repo__skeleton" key={index} aria-hidden="true" />
              ))
            : shown.map((repo, index) => (
                <RepoCard repo={repo} key={repo.name} index={index} />
              ))}

          {!loading && filtered.length === 0 && (
            <div className="empty">
              <strong>Nothing matches that search</strong>
              Try a different keyword, or clear the filters to see all {repos.length} projects.
            </div>
          )}
        </div>

        {visible < filtered.length && (
          <div className="show-more">
            <button
              className="btn"
              type="button"
              onClick={() => setVisible((value) => value + PAGE)}
            >
              Show {Math.min(PAGE, filtered.length - visible)} more
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function RepoCard({ repo, index }: { repo: Repo; index: number }) {
  const accent = languageColor(repo.language)
  return (
    <a
      className="repo"
      href={repo.html_url}
      target="_blank"
      rel="noreferrer noopener"
      style={
        {
          '--repo-accent': accent,
          animationDelay: `${Math.min(index, 8) * 40}ms`,
        } as CSSProperties
      }
    >
      <div className="repo__head">
        <span className="repo__name">
          {repo.name}
          <ArrowUpRight />
        </span>
      </div>

      <p className="repo__desc">{repo.description ?? 'No description yet — open the repo to see the code.'}</p>

      {repo.topics.length > 0 && (
        <div className="repo__topics">
          {repo.topics.slice(0, 3).map((topic) => (
            <span className="tag" key={topic}>
              {topic}
            </span>
          ))}
          {repo.topics.length > 3 && <span className="tag">+{repo.topics.length - 3}</span>}
        </div>
      )}

      <div className="repo__foot">
        <span className="repo__lang" style={{ '--lang-color': accent } as CSSProperties}>
          <span className="dot" aria-hidden="true" />
          {repo.language ?? 'Docs'}
        </span>
        <span className="repo__metric" title={`${repo.stargazers_count} stars`}>
          <StarIcon /> {repo.stargazers_count}
        </span>
        <span className="repo__metric" title={`${repo.forks_count} forks`}>
          <ForkIcon /> {repo.forks_count}
        </span>
        <span className="repo__when">{timeAgo(repo.updated_at)}</span>
      </div>
    </a>
  )
}
