import type { Project } from '../data/site'
import { IconExternal, IconGithub } from './Icons'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card__media">
        <img
          src={project.image}
          alt={project.imageAlt}
          width="1200"
          height="750"
          loading="lazy"
          decoding="async"
        />
        <span className={`status-badge status-badge--${project.status}`}>
          {project.statusLabel}
        </span>
      </div>
      <div className="project-card__body">
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="stack-list" aria-label={`${project.name} technologies`}>
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <ul className="feature-list">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        {project.note && <p className="project-note">{project.note}</p>}
        {project.github ? (
          <a
            className="project-link"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            <IconGithub size={16} /> View repository <IconExternal size={14} />
            <span className="sr-only">View {project.name} on GitHub (opens in a new tab)</span>
          </a>
        ) : (
          <span className="project-link project-link--muted">
            Local project — repository not public yet
          </span>
        )}
      </div>
    </article>
  )
}
