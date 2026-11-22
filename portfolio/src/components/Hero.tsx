import type { CSSProperties } from 'react'
import { profile } from '../data/profile'
import { languageBreakdown, shortDate, totalStars, type GithubData } from '../lib/github'
import { useTypewriter } from '../hooks/useUi'
import { ArrowUpRight, FirefoxIcon, GitHubIcon, PenIcon, TelegramIcon } from './Icons'

type Props = { data: GithubData; loading: boolean }

const number = new Intl.NumberFormat('en')

export function Hero({ data, loading }: Props) {
  const typed = useTypewriter(profile.roles)
  const { user, repos, live } = data
  const stars = totalStars(repos)
  const langs = languageBreakdown(repos).slice(0, 5)
  const langTotal = langs.reduce((sum, item) => sum + item.count, 0) || 1
  const badgeState = loading ? 'loading' : live ? 'live' : 'snapshot'
  const badgeLabel = loading ? 'syncing…' : live ? 'live · github' : 'saved snapshot'

  return (
    <section className="hero" id="home">
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow">
            <span className="eyebrow__pulse" aria-hidden="true" />
            Open to collaborations
          </span>

          <h1 className="hero__title">
            Firefox add-ons &amp; Python apps that <span className="grad">just work</span>.
          </h1>

          <p className="hero__type">
            <span className="prompt" aria-hidden="true">
              &gt;
            </span>
            <span>
              {typed}
              <span className="caret" aria-hidden="true" />
            </span>
          </p>

          <p className="hero__lead">
            I&apos;m <strong>WerList99</strong> — a developer from Morocco building privacy-first browser
            extensions and desktop tools in Python, then writing about Windows performance and the things
            I automate along the way.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#work">
              Explore {repos.length} projects
              <ArrowUpRight />
            </a>
            <a
              className="btn"
              href="https://werlist99.blogspot.com/"
              target="_blank"
              rel="noreferrer noopener"
            >
              <PenIcon />
              Read the blog
            </a>
            <a
              className="btn btn--ghost"
              href="https://t.me/werlist99"
              target="_blank"
              rel="noreferrer noopener"
            >
              <TelegramIcon />
              Telegram
            </a>
          </div>

          <div className="hero__socials">
            <span>Find me on</span>
            <a
              className="social-link"
              href={profile.links[0].href}
              target="_blank"
              rel="noreferrer noopener"
            >
              <GitHubIcon /> GitHub
            </a>
            <a
              className="social-link"
              href="https://addons.mozilla.org/en-US/firefox/user/19705561/"
              target="_blank"
              rel="noreferrer noopener"
            >
              <FirefoxIcon /> Mozilla AMO
            </a>
            <a
              className="social-link"
              href="https://extefw99.blogspot.com/"
              target="_blank"
              rel="noreferrer noopener"
            >
              <PenIcon /> Extensions hub
            </a>
          </div>
        </div>

        <aside className="id-card" aria-label="GitHub profile summary">
          <div className="id-card__top">
            <div className="avatar-wrap">
              <img
                className="avatar"
                src={user.avatar_url}
                alt="WerList99 avatar"
                width={62}
                height={62}
                loading="eager"
              />
            </div>
            <div>
              <div className="id-card__name">{user.name ?? 'WerList99'}</div>
              <div className="id-card__handle">@{user.login}</div>
            </div>
            <span className="id-card__badge" data-state={badgeState}>
              <span className="dot" style={{ background: 'currentColor', boxShadow: 'none' }} />
              {badgeLabel}
            </span>
          </div>

          <div className="id-card__stats">
            <div className="id-stat">
              <div className="id-stat__value">{number.format(user.public_repos)}</div>
              <div className="id-stat__label">repos</div>
            </div>
            <div className="id-stat">
              <div className="id-stat__value">{number.format(stars)}</div>
              <div className="id-stat__label">stars</div>
            </div>
            <div className="id-stat">
              <div className="id-stat__value">{number.format(user.followers)}</div>
              <div className="id-stat__label">followers</div>
            </div>
          </div>

          <div className="langs">
            <div className="langs__head">
              <span>Top languages</span>
              <span aria-hidden="true">{langs.length ? `${langs.length} tracked` : '—'}</span>
            </div>
            <div
              className="langs__bar"
              role="img"
              aria-label={langs.map((lang) => `${lang.name} ${lang.count} repos`).join(', ')}
            >
              {langs.map((lang) => (
                <span
                  key={lang.name}
                  className="langs__seg"
                  style={
                    {
                      width: `${Math.max(6, (lang.count / langTotal) * 100)}%`,
                      background: lang.color,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
            <div className="langs__legend">
              {langs.map((lang) => (
                <span key={lang.name}>
                  <i style={{ background: lang.color }} aria-hidden="true" />
                  {lang.name}
                </span>
              ))}
            </div>
          </div>

          <div className="id-card__foot">
            <span>★ since {shortDate(user.created_at)}</span>
            <a href={user.html_url} target="_blank" rel="noreferrer noopener">
              github.com/{user.login}
            </a>
          </div>
        </aside>
      </div>

      <div className="container">
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map((copy) => (
              <div key={copy} style={{ display: 'flex', gap: 34 }}>
                {[
                  'WebExtensions',
                  'Python · CustomTkinter',
                  'Privacy tooling',
                  'SMTP / IMAP',
                  'Telegram Bot API',
                  'Windows optimisation',
                  'PySide6',
                  'Automation',
                  'Firefox AMO',
                  'Bulk messaging',
                  'Tech writing',
                ].map((item) => (
                  <span className="marquee__item" key={`${copy}-${item}`}>
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
