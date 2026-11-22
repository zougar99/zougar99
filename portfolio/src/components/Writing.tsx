import { writing } from '../data/profile'
import { ArrowUpRight } from './Icons'

export function Writing() {
  return (
    <section className="section" id="writing">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="section__label">06 — writing</span>
            <h2 className="section__title">
              I write down the fix <em>before I forget it</em>.
            </h2>
            <p className="section__sub">
              Windows optimisation guides, troubleshooting walkthroughs and add-on documentation — published
              on Blogger and Mozilla&apos;s add-on store.
            </p>
          </div>
        </div>

        <div className="writing-grid">
          {writing.map((post, index) => (
            <a
              className="writing-card reveal"
              key={post.title}
              href={post.href}
              target="_blank"
              rel="noreferrer noopener"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <span className="writing-card__emoji" aria-hidden="true">
                {post.emoji}
              </span>
              <span className="writing-card__tag">{post.tag}</span>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <span className="writing-card__go">
                Visit <ArrowUpRight />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
