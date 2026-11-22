import type { CSSProperties } from 'react'
import { featured } from '../data/profile'
import type { GithubData } from '../lib/github'
import { ArrowUpRight, StarIcon } from './Icons'

type Props = { data: GithubData }

export function Featured({ data }: Props) {
  const byName = new Map(data.repos.map((repo) => [repo.name.toLowerCase(), repo]))

  return (
    <section className="section" id="featured">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="section__label">04 — featured projects</span>
            <h2 className="section__title">
              The four things I point people to <em>first</em>.
            </h2>
            <p className="section__sub">
              From the profile README: the messaging app, the Firefox add-ons, the tech blog and the
              extensions hub. Star counts are pulled live from GitHub.
            </p>
          </div>
        </div>

        <div className="featured-grid">
          {featured.map((project, index) => {
            const repo = project.repo ? byName.get(project.repo.toLowerCase()) : undefined
            return (
              <a
                className="feature reveal"
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noreferrer noopener"
                style={
                  {
                    '--feature-accent': project.accent,
                    transitionDelay: `${index * 70}ms`,
                  } as CSSProperties
                }
              >
                <div className="feature__top">
                  <span className="feature__emoji" aria-hidden="true">
                    {project.emoji}
                  </span>
                  <span className="feature__meta">{project.meta}</span>
                  {repo && (
                    <span className="feature__stars" title={`${repo.stargazers_count} stars on GitHub`}>
                      <StarIcon /> {repo.stargazers_count}
                    </span>
                  )}
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="feature__foot">
                  <span>{project.tech}</span>
                  <span className="feature__link">
                    {project.cta} <ArrowUpRight />
                  </span>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
