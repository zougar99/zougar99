import { profile } from '../data/profile'
import { ArrowUpRight, GitHubIcon, TelegramIcon } from './Icons'

export function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact__card reveal">
          <div className="contact__inner">
            <span className="section__label" style={{ marginBottom: 0 }}>
              07 — connect
            </span>
            <h2>Got a bug, a browser problem, or an idea worth automating?</h2>
            <p>
              Telegram is the fastest way to reach me. For code, issues and pull requests, GitHub is the
              place. I&apos;m always up for a privacy tool, a desktop utility, or a tricky Windows problem.
            </p>

            <div className="contact__actions">
              <a
                className="btn btn--primary"
                href="https://t.me/werlist99"
                target="_blank"
                rel="noreferrer noopener"
              >
                <TelegramIcon />
                Message @werlist99
              </a>
              <a
                className="btn"
                href="https://github.com/zougar99"
                target="_blank"
                rel="noreferrer noopener"
              >
                <GitHubIcon />
                Open an issue
              </a>
              <a
                className="btn btn--ghost"
                href="https://werlist99.blogspot.com/"
                target="_blank"
                rel="noreferrer noopener"
              >
                Read the blog
                <ArrowUpRight />
              </a>
            </div>

            <div className="contact__links">
              {profile.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer noopener">
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
