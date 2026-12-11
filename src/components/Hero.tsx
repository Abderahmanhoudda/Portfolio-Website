import { useState, type KeyboardEvent } from 'react'
import { PROFILE, PROJECTS } from '../data/site'
import { IconArrow, IconExternal, IconGithub, IconLinkedIn } from './Icons'

export default function Hero() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const featured = PROJECTS[selectedIndex]

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const last = PROJECTS.length - 1
    let next = selectedIndex
    if (event.key === 'ArrowRight') next = selectedIndex === last ? 0 : selectedIndex + 1
    if (event.key === 'ArrowLeft') next = selectedIndex === 0 ? last : selectedIndex - 1
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    setSelectedIndex(next)
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')
    buttons[next]?.focus()
  }

  return (
    <section className="hero section-anchor" id="home" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-copy">
          <h1 id="hero-title">{PROFILE.name}</h1>
          <p className="hero-role">{PROFILE.role}</p>
          <p className="hero-intro">{PROFILE.intro}</p>

          <div className="hero-actions">
            <a className="btn btn--primary" href="#projects">
              View Projects <IconArrow size={17} />
            </a>
            <a className="hero-text-link" href="#contact">
              Contact Me
            </a>
          </div>

          <div className="hero-social">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <IconGithub size={18} /> GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <IconLinkedIn size={18} /> LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-showcase">
          <div
            className="showcase-tabs"
            role="tablist"
            aria-label="Featured built projects"
            onKeyDown={onTabKeyDown}
          >
            {PROJECTS.map((project, index) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                id={`hero-tab-${project.id}`}
                className="showcase-tab"
                aria-selected={selectedIndex === index}
                tabIndex={selectedIndex === index ? 0 : -1}
                onClick={() => setSelectedIndex(index)}
              >
                {project.name}
              </button>
            ))}
          </div>

          <div
            className="showcase-frame"
            role="tabpanel"
            aria-labelledby={`hero-tab-${featured.id}`}
          >
            <img
              src={featured.image}
              alt={featured.imageAlt}
              width="1200"
              height="750"
              decoding="async"
            />
            <div className="showcase-meta">
              <div className="showcase-meta__text">
                <span className="showcase-title">{featured.name}</span>
                <span className="showcase-stack">{featured.stack.slice(0, 4).join(' · ')}</span>
              </div>
              {featured.github ? (
                <a
                  className="showcase-action"
                  href={featured.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  Repository <IconExternal size={14} />
                  <span className="sr-only"> — {featured.name} on GitHub (opens in a new tab)</span>
                </a>
              ) : (
                <a className="showcase-action" href="#projects">
                  Details <IconArrow size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
