import { useEffect, useState, type CSSProperties } from 'react'
import { profile } from '../data/profile'
import { useActiveSection, useScrollState, type Theme } from '../hooks/useUi'
import { ArrowUpRight, CloseIcon, GitHubIcon, MenuIcon, MoonIcon, SunIcon, TelegramIcon } from './Icons'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'stack', label: 'Stack' },
  { id: 'writing', label: 'Writing' },
  { id: 'contact', label: 'Connect' },
]

type Props = { theme: Theme; onToggleTheme: () => void }

export function Nav({ theme, onToggleTheme }: Props) {
  const { progress, scrolled } = useScrollState()
  const active = useActiveSection(links.map((link) => link.id))
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="nav__inner">
          <a className="brand" href="#home" aria-label="WerList99 — back to top">
            <span className="brand__mark">W99</span>
            <span>
              werlist99
              <span className="brand__sub" style={{ display: 'block' }}>
                firefox · python · blog
              </span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Main navigation">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav__link${active === link.id ? ' is-active' : ''}`}
                aria-current={active === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a
              className="icon-btn"
              href={profile.links[0].href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              title="GitHub profile"
            >
              <GitHubIcon />
            </a>
            <a
              className="icon-btn"
              href="https://t.me/werlist99"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Telegram"
              title="Telegram"
            >
              <TelegramIcon />
            </a>
            <button
              className="icon-btn"
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <a className="btn btn--primary nav__cta" href="#contact">
              Let&apos;s talk
              <ArrowUpRight />
            </a>
            <button
              className="icon-btn nav__burger"
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
        <div
          className="nav__progress"
          style={{ '--progress': `${progress}%` } as CSSProperties}
          aria-hidden="true"
        />
      </header>

      {open && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile navigation">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className={active === link.id ? 'is-active' : undefined}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>
            Let&apos;s talk →
          </a>
        </nav>
      )}
    </>
  )
}
