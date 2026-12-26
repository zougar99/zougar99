import { useMemo } from 'react'
import {
  languageBreakdown,
  shortDate,
  timeAgo,
  totalForks,
  totalStars,
  type GithubData,
} from '../lib/github'

type Props = { data: GithubData }

const WEEKS = 12
const WEEK_MS = 7 * 24 * 60 * 60 * 1000

type Bucket = { start: Date; count: number }

function buildActivity(repos: GithubData['repos']): Bucket[] {
  const end = Date.now()
  const buckets: Bucket[] = Array.from({ length: WEEKS }, (_, index) => ({
    start: new Date(end - (WEEKS - index) * WEEK_MS),
    count: 0,
  }))

  for (const repo of repos) {
    const updated = new Date(repo.updated_at).getTime()
    if (Number.isNaN(updated)) continue
    const diff = end - updated
    if (diff < 0 || diff >= WEEKS * WEEK_MS) continue
    const index = WEEKS - 1 - Math.floor(diff / WEEK_MS)
    const bucket = buckets[Math.max(0, Math.min(WEEKS - 1, index))]
    if (bucket) bucket.count += 1
  }

  return buckets
}

const labelFormat = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' })

export function GithubStats({ data }: Props) {
  const { user, repos, live, fetchedAt } = data
  const langs = languageBreakdown(repos)
  const langTotal = langs.reduce((sum, lang) => sum + lang.count, 0) || 1
  const activity = useMemo(() => buildActivity(repos), [repos])
  const peak = Math.max(1, ...activity.map((bucket) => bucket.count))
  const updates = activity.reduce((sum, bucket) => sum + bucket.count, 0)
  const busiest = activity.reduce((best, bucket) => (bucket.count > best.count ? bucket : best), activity[0])
  const recent = repos.filter((repo) => Date.now() - new Date(repo.updated_at).getTime() < 30 * 24 * 3600 * 1000)
  const newest = [...repos].sort(
    (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
  )[0]
  const topRepo = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count)[0]

  const rows = [
    { label: 'Public repositories', value: String(user.public_repos) },
    { label: 'Stars earned', value: String(totalStars(repos)) },
    { label: 'Forks', value: String(totalForks(repos)) },
    { label: 'Followers', value: String(user.followers) },
    { label: 'Following', value: String(user.following) },
    { label: 'Most starred repo', value: topRepo ? `${topRepo.name} · ${topRepo.stargazers_count}★` : '—' },
    { label: 'On GitHub since', value: shortDate(user.created_at) },
    ...(user.location ? [{ label: 'Based in', value: user.location }] : []),
  ]

  return (
    <section className="section" id="stats">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="section__label">05 — github stats</span>
            <h2 className="section__title">
              The numbers behind the <em>README badges</em>.
            </h2>
            <p className="section__sub">
              Stars, repos and language mix recomputed from the public GitHub API on every visit — plus a
              12-week activity map built from repository push dates.
            </p>
          </div>
          <div className="toolbar__meta">
            <span>{live ? 'live data' : 'saved snapshot'}</span>
            {fetchedAt > 0 && <span>· {timeAgo(new Date(fetchedAt).toISOString())}</span>}
          </div>
        </div>

        <div className="gh-grid reveal">
          <article className="gh-card">
            <header className="gh-card__head">
              <h3>GitHub at a glance</h3>
              <span className="gh-card__tag">{user.login}</span>
            </header>
            <dl className="gh-rows">
              {rows.map((row) => (
                <div className="gh-row" key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </article>

          <article className="gh-card">
            <header className="gh-card__head">
              <h3>Top languages</h3>
              <span className="gh-card__tag">by repo count</span>
            </header>
            <ul className="lang-rows">
              {langs.map((lang) => (
                <li className="lang-row" key={lang.name}>
                  <span className="lang-row__name">
                    <i style={{ background: lang.color }} aria-hidden="true" />
                    {lang.name}
                  </span>
                  <span className="lang-row__bar" aria-hidden="true">
                    <i
                      style={{
                        width: `${Math.max(4, (lang.count / langTotal) * 100)}%`,
                        background: lang.color,
                      }}
                    />
                  </span>
                  <span className="lang-row__value">
                    {lang.count} · {Math.round((lang.count / langTotal) * 100)}%
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="gh-card gh-card--wide">
            <header className="gh-card__head">
              <h3>Repo activity</h3>
              <span className="gh-card__tag">last 12 weeks · {peak} max/week</span>
            </header>

            <div
              className="activity"
              role="img"
              aria-label={`Repository updates per week for the last ${WEEKS} weeks: ${activity
                .map((bucket) => `${bucket.count} in week of ${labelFormat.format(bucket.start)}`)
                .join(', ')}`}
            >
              {activity.map((bucket, index) => (
                <div
                  className="activity__col"
                  key={bucket.start.toISOString()}
                  title={`${bucket.count} repo update${bucket.count === 1 ? '' : 's'} · week of ${labelFormat.format(bucket.start)}`}
                >
                  <div className="activity__track">
                    <span
                      className="activity__bar"
                      data-empty={bucket.count === 0 ? 'true' : undefined}
                      style={{ height: `${Math.max(5, (bucket.count / peak) * 100)}%` }}
                    />
                  </div>
                  {(index === 0 || index === WEEKS - 1 || index % 3 === 0) && (
                    <span className="activity__label">{labelFormat.format(bucket.start)}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="activity__foot">
              <div className="mini">
                <span className="mini__value">{updates}</span>
                <span className="mini__label">repo updates in 12 weeks</span>
              </div>
              <div className="mini">
                <span className="mini__value">{recent.length}</span>
                <span className="mini__label">repos touched in 30 days</span>
              </div>
              <div className="mini">
                <span className="mini__value">{newest ? timeAgo(newest.updated_at) : '—'}</span>
                <span className="mini__label">last public push</span>
              </div>
              <div className="mini">
                <span className="mini__value">{busiest ? labelFormat.format(busiest.start) : '—'}</span>
                <span className="mini__label">busiest week</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
