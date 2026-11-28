import { PROFILE } from '../data/site'
import { IconArrow, IconGithub, IconLinkedIn } from './Icons'

const ORBIT_TAGS = ['React', 'TypeScript', 'Python', 'FastAPI', 'scikit-learn', 'REST APIs']

export default function Hero() {
  return (
    <section className="hero section-anchor" id="home" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Portfolio / Projects</p>
          <h1 id="hero-title">
            {PROFILE.name}
            <span className="hero-role">{PROFILE.role}</span>
          </h1>
          <p className="hero-intro">{PROFILE.intro}</p>
          <div className="hero-actions">
            <a className="btn btn--primary" href="#projects">
              View Projects <IconArrow size={17} />
            </a>
            <a className="btn btn--secondary" href="#contact">Contact Me</a>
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

        <div className="hero-visual" aria-hidden="true">
          <div className="orbit-frame">
            <div className="orbit-ring orbit-ring--one" />
            <div className="orbit-ring orbit-ring--two" />
            <div className="orbit-core">
              <span>AH</span>
            </div>
            {ORBIT_TAGS.map((tag, index) => (
              <span className={`orbit-tag orbit-tag--${index + 1}`} key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <p className="hero-visual-caption">Build · Test · Document</p>
        </div>
      </div>
    </section>
  )
}
