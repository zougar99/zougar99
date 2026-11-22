import { About } from './components/About'
import { Contact } from './components/Contact'
import { Featured } from './components/Featured'
import { GithubStats } from './components/GithubStats'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Stack } from './components/Stack'
import { Stats } from './components/Stats'
import { Writing } from './components/Writing'
import { ArrowUp } from './components/Icons'
import { useGithub } from './hooks/useGithub'
import { useScrollReveal, useScrollState, useTheme } from './hooks/useUi'

export default function App() {
  const { data, loading, refresh } = useGithub()
  const { theme, toggle } = useTheme()
  const { showTop } = useScrollState()
  useScrollReveal()

  return (
    <>
      <a className="sr-only" href="#work">
        Skip to projects
      </a>

      <Nav theme={theme} onToggleTheme={toggle} />

      <main>
        <Hero data={data} loading={loading} />
        <Stats data={data} />
        <About />
        <Stack data={data} />
        <Projects data={data} loading={loading} onRefresh={refresh} />
        <Featured data={data} />
        <GithubStats data={data} />
        <Writing />
        <Contact />
      </main>

      <Footer />

      <button
        className={`to-top${showTop ? ' is-on' : ''}`}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp />
      </button>
    </>
  )
}
