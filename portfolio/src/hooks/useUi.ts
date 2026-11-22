import { useCallback, useEffect, useMemo, useState } from 'react'

/* ------------------------------------------------------------------ */
/* Theme                                                              */
/* ------------------------------------------------------------------ */
export type Theme = 'dark' | 'light'
const THEME_KEY = 'wl99:theme'

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    /* ignore */
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => initialTheme())

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', theme === 'dark' ? '#070b14' : '#f6f8fd')
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  return {
    theme,
    toggle: useCallback(() => setTheme((value) => (value === 'dark' ? 'light' : 'dark')), []),
  }
}

/* ------------------------------------------------------------------ */
/* Scroll state                                                       */
/* ------------------------------------------------------------------ */
export function useScrollState() {
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const top = window.scrollY
        const height = document.documentElement.scrollHeight - window.innerHeight
        setProgress(height > 0 ? Math.min(100, (top / height) * 100) : 0)
        setScrolled(top > 12)
        setShowTop(top > 640)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return { progress, scrolled, showTop }
}

/* ------------------------------------------------------------------ */
/* Active section highlight                                           */
/* ------------------------------------------------------------------ */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? '')
  const key = useMemo(() => ids.join('|'), [ids])

  useEffect(() => {
    const sections = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-22% 0px -62% 0px', threshold: [0.05, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [key])

  return active
}

/* ------------------------------------------------------------------ */
/* One-shot scroll reveal for `.reveal` nodes                          */
/* ------------------------------------------------------------------ */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document
        .querySelectorAll<HTMLElement>('.reveal')
        .forEach((node) => node.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    const watch = () => {
      document
        .querySelectorAll<HTMLElement>('.reveal:not(.is-visible)')
        .forEach((node) => observer.observe(node))
    }

    watch()

    // New nodes can appear after filtering/loading; keep observing them.
    const mutations = new MutationObserver(watch)
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])
}

/* ------------------------------------------------------------------ */
/* Typewriter                                                         */
/* ------------------------------------------------------------------ */
export function useTypewriter(words: string[], speed = 62, pause = 1900) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (words.length === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0])
      return
    }

    const word = words[index % words.length]
    let timer: number

    if (!deleting && text === word) {
      timer = window.setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((value) => (value + 1) % words.length)
    } else {
      timer = window.setTimeout(
        () => {
          setText((current) =>
            deleting ? word.slice(0, Math.max(0, current.length - 1)) : word.slice(0, current.length + 1),
          )
        },
        deleting ? speed / 2 : speed,
      )
    }

    return () => window.clearTimeout(timer)
  }, [text, deleting, index, words, speed, pause])

  return text
}

/* ------------------------------------------------------------------ */
/* In-view flag (for stat counters)                                   */
/* ------------------------------------------------------------------ */
export function useInView<T extends HTMLElement>() {
  const [node, setNode] = useState<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [node])

  return { ref: setNode, inView }
}

/* ------------------------------------------------------------------ */
/* Count-up number                                                    */
/* ------------------------------------------------------------------ */
/** Smoothly animates a number when it scrolls into view or changes. */
export function useCountUp(target: number, active: boolean, duration = 900): number {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    if (target === 0) {
      setValue(0)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return
    }
    let frame = 0
    const start = performance.now()
    const from = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(from + (target - from) * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, active, duration])

  return value
}
