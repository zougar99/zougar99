import { Fragment, type ReactElement, type ReactNode } from 'react'
import {
  aboutYaml,
  facts,
  listFromYaml,
  skillGroups,
  type SkillGroup,
  type YamlEntry,
} from '../data/profile'
import { CodeIcon, ExtensionsIcon, PenIcon, PythonIcon } from './Icons'

const icons: Record<SkillGroup['icon'], ReactElement> = {
  extensions: <ExtensionsIcon />,
  python: <PythonIcon />,
  blog: <PenIcon />,
  opensource: <CodeIcon />,
}

/** Renders the README `about me` YAML block with light syntax colouring. */
function YamlBlock({ entries }: { entries: YamlEntry[] }) {
  const lines: ReactNode[] = []

  entries.forEach((entry, index) => {
    if (index > 0) lines.push('\n')

    if (entry.value !== undefined) {
      lines.push(
        <Fragment key={entry.key}>
          <span className="k">{entry.key}</span>: <span className="s">&quot;{entry.value}&quot;</span>
        </Fragment>,
      )
      return
    }

    lines.push(
      <Fragment key={entry.key}>
        <span className="k">{entry.key}</span>:
      </Fragment>,
    )

    if (entry.list) {
      entry.list.forEach((item, itemIndex) => {
        lines.push(
          <Fragment key={`${entry.key}-${itemIndex}`}>
            {'\n  '}
            <span className="d">-</span> <span className="s">{item}</span>
          </Fragment>,
        )
      })
    }

    if (entry.map) {
      entry.map.forEach((pair) => {
        lines.push(
          <Fragment key={`${entry.key}-${pair.key}`}>
            {'\n  '}
            <span className="k">{pair.key}</span>: <span className="s">&quot;{pair.value}&quot;</span>
          </Fragment>,
        )
      })
    }
  })

  return <>{lines}</>
}

export function About() {
  const interests = listFromYaml('interests')
  const learning = listFromYaml('learning')

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="section__label">01 — about me</span>
            <h2 className="section__title">
              A one-person product studio for <em>small sharp tools</em>.
            </h2>
            <p className="section__sub">
              Firefox extension developer, Python desktop app developer and tech blogger — straight from my
              GitHub profile. I fix it, automate it, then write about it.
            </p>
          </div>
        </div>

        <div className="about__grid">
          <div className="code-card reveal">
            <div className="code-card__bar">
              <div className="code-card__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <span className="code-card__file">about_me.yml</span>
            </div>
            <pre className="code-card__body">
              <code>
                <span className="c"># about me — from the profile README</span>
                {'\n'}
                <YamlBlock entries={aboutYaml} />
              </code>
            </pre>
          </div>

          <div>
            <div className="facts reveal">
              {facts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <div className="fact__label">{fact.label}</div>
                  <div className="fact__value">{fact.value}</div>
                  <div className="fact__hint">{fact.hint}</div>
                </div>
              ))}
            </div>

            <div className="focus reveal" style={{ transitionDelay: '120ms' }}>
              <FocusCard title="Interests" items={interests} tone="accent" />
              <FocusCard title="Currently learning" items={learning} tone="violet" />
            </div>
          </div>
        </div>

        <div className="services">
          {skillGroups.map((group, index) => (
            <article
              className="service reveal"
              key={group.title}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="service__icon">{icons[group.icon]}</div>
              <h3>{group.title}</h3>
              <p>{group.blurb}</p>
              <div className="service__tags">
                {group.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FocusCard({
  title,
  items,
  tone,
}: {
  title: string
  items: string[]
  tone: 'accent' | 'violet'
}) {
  return (
    <div className="focus-card" data-tone={tone}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span aria-hidden="true">▸</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
