import { SKILL_GROUPS } from '../data/site'
import { skillIcon } from './Icons'

export default function Skills() {
  return (
    <section className="section section-anchor section--muted" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading">
          <h2 id="skills-title">Technologies I work with and learn.</h2>
          <p className="section-subtitle">A practical stack for building and testing complete projects.</p>
        </div>
        <div className="skills-matrix">
          {SKILL_GROUPS.map((group) => {
            const Icon = skillIcon[group.icon]
            return (
              <section className="skill-row" key={group.title} aria-label={group.title}>
                <div className="skill-row__label">
                  <span className="skill-row__icon"><Icon size={18} /></span>
                  <h3>{group.title}</h3>
                </div>
                <ul className="skill-items">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
