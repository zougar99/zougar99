import {
  languageBreakdown,
  totalForks,
  totalStars,
  type GithubData,
} from '../lib/github'
import { useCountUp, useInView } from '../hooks/useUi'

type Props = { data: GithubData }

type StatDef = { value: number; label: string; hint: string }

export function Stats({ data }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const langs = languageBreakdown(data.repos)

  const defs: StatDef[] = [
    { value: data.repos.length, label: 'Public projects', hint: 'and counting' },
    { value: totalStars(data.repos), label: 'Stars earned', hint: 'from the community' },
    { value: totalForks(data.repos), label: 'Forks', hint: totalForks(data.repos) === 1 ? 'fork' : 'forks & remixes' },
    { value: langs.length, label: 'Languages used', hint: langs[0] ? `mostly ${langs[0].name}` : 'polyglot' },
  ]

  return (
    <div className="container">
      <div className="stats reveal" ref={ref}>
        {defs.map((def) => (
          <Stat key={def.label} {...def} active={inView} />
        ))}
      </div>
    </div>
  )
}

function Stat({ value, label, hint, active }: StatDef & { active: boolean }) {
  const animated = useCountUp(value, active)
  return (
    <div className="stat">
      <div className="stat__value">{animated}</div>
      <div className="stat__label">{label}</div>
      <div className="stat__hint">{hint}</div>
    </div>
  )
}
