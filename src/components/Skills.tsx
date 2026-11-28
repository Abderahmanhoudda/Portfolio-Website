import { SKILL_GROUPS } from '../data/site'
import { skillIcon } from './Icons'

export default function Skills() {
  return (
    <section className="section section-anchor section--muted" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">02 / Toolkit</p>
          <h2 id="skills-title">Technologies I work with and learn.</h2>
          <p className="section-subtitle">A practical stack for building and testing complete projects.</p>
        </div>
        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => {
            const Icon = skillIcon[group.icon]
            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-card__icon"><Icon size={20} /></div>
                <h3>{group.title}</h3>
                <ul className="skill-list">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
