import type { CSSProperties } from 'react'
import { stack } from '../data/profile'
import { languageBreakdown, type GithubData } from '../lib/github'

type Props = { data: GithubData }

export function Stack({ data }: Props) {
  const langs = languageBreakdown(data.repos).slice(0, 6)
  const total = langs.reduce((sum, lang) => sum + lang.count, 0) || 1

  return (
    <section className="section" id="stack">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="section__label">02 — stack</span>
            <h2 className="section__title">
              Tools I reach for <em>every day</em>.
            </h2>
            <p className="section__sub">
              Mostly Python for the heavy lifting, JavaScript for the browser, and a very reliable SMTP
              connection in between.
            </p>
          </div>
        </div>

        <div className="stack-grid reveal">
          {stack.map((group) => (
            <div className="stack-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="stack-items">
                {group.items.map((item) => (
                  <span
                    className="stack-pill"
                    key={item.name}
                    style={{ '--pill-color': item.color } as CSSProperties}
                  >
                    <span className="stack-pill__glyph" aria-hidden="true">
                      {item.short}
                    </span>
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="stack-grid reveal" style={{ marginTop: 14 }}>
          <div className="stack-group" style={{ gridColumn: '1 / -1' }}>
            <h3>Languages across my public repos</h3>
            <div className="langs__bar" style={{ height: 12 }}>
              {langs.map((lang) => (
                <span
                  key={lang.name}
                  className="langs__seg"
                  style={{
                    width: `${Math.max(4, (lang.count / total) * 100)}%`,
                    background: lang.color,
                  }}
                />
              ))}
            </div>
            <div className="langs__legend" style={{ marginTop: 12 }}>
              {langs.map((lang) => (
                <span key={lang.name}>
                  <i style={{ background: lang.color }} aria-hidden="true" />
                  {lang.name} · {lang.count}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
