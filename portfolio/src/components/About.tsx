import type { ReactElement } from 'react'
import { facts, skillGroups, type SkillGroup } from '../data/profile'
import { CodeIcon, ExtensionsIcon, PenIcon, PythonIcon } from './Icons'

const icons: Record<SkillGroup['icon'], ReactElement> = {
  extensions: <ExtensionsIcon />,
  python: <PythonIcon />,
  blog: <PenIcon />,
  opensource: <CodeIcon />,
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section__head reveal">
          <div>
            <span className="section__label">01 — about</span>
            <h2 className="section__title">
              A one-person product studio for <em>small sharp tools</em>.
            </h2>
            <p className="section__sub">
              Most of what I ship starts as a personal annoyance: a browser that leaks too much, a Windows
              machine that got slow, a mailing list that needed a real desktop tool. I fix it, then I publish
              it.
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
              <span className="code-card__file">profile.yml</span>
            </div>
            <pre className="code-card__body">
              <code>
                <span className="c"># the short version</span>
                {'\n'}
                <span className="k">name</span>: <span className="s">WerList99</span>
                {'\n'}
                <span className="k">roles</span>:{'\n'}
                {'  '}- <span className="s">Firefox Extension Developer</span>
                {'\n'}
                {'  '}- <span className="s">Python Desktop App Developer</span>
                {'\n'}
                {'  '}- <span className="s">Tech Blogger</span>
                {'\n'}
                <span className="k">connect</span>:{'\n'}
                {'  '}<span className="k">telegram</span>: <span className="s">"@werlist99"</span>
                {'\n'}
                {'  '}<span className="k">blog</span>: <span className="s">"werlist99.blogspot.com"</span>
                {'\n'}
                {'  '}<span className="k">extensions</span>: <span className="s">"extefw99.blogspot.com"</span>
                {'\n'}
                <span className="k">currently_working_on</span>:{'\n'}
                {'  '}- <span className="s">OmniSend Pro</span>
                {'\n'}
                {'  '}- <span className="s">WebExtensions for Mozilla AMO</span>
                {'\n'}
                <span className="k">fun_fact</span>: <span className="s">"I automate everything I do more than twice"</span>
              </code>
            </pre>
          </div>

          <div className="facts reveal" style={{ transitionDelay: '120ms' }}>
            {facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <div className="fact__label">{fact.label}</div>
                <div className="fact__value">{fact.value}</div>
                <div className="fact__hint">{fact.hint}</div>
              </div>
            ))}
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
