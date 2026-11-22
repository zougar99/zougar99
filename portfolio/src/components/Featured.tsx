import type { CSSProperties } from 'react'
import { featured } from '../data/profile'
import { ArrowUpRight } from './Icons'

export function Featured() {
  return (
    <section className="section" id="featured">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="section__label">03 — featured</span>
            <h2 className="section__title">
              The projects I keep <em>coming back to</em>.
            </h2>
            <p className="section__sub">
              A few tools that started as scripts on my own machine and turned into something other people
              use. Each one is open source unless it lives on Mozilla&apos;s add-on store.
            </p>
          </div>
        </div>

        <div className="featured-grid">
          {featured.map((project, index) => (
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
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="feature__foot">
                <span>{project.tech}</span>
                <span className="feature__link">
                  Open <ArrowUpRight />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
