import type { Project } from '../data/site'
import { IconExpand, IconExternal, IconGithub } from './Icons'

type ProjectCardProps = {
  project: Project
  onPreview: (project: Project) => void
}

export default function ProjectCard({ project, onPreview }: ProjectCardProps) {
  return (
    <article className="project-card">
      <button
        type="button"
        className="project-card__media"
        onClick={() => onPreview(project)}
        aria-label={`Inspect ${project.name} screenshot preview`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          width="1200"
          height="750"
          loading="lazy"
          decoding="async"
        />
        <span className="media-zoom-hint" aria-hidden="true">
          <IconExpand size={15} /> Preview
        </span>
      </button>

      <div className="project-card__body">
        <header className="project-card__header">
          <h3>{project.name}</h3>
          <span className={`status-label status-label--${project.status}`}>
            <span className="status-dot" aria-hidden="true" />
            {project.statusLabel}
          </span>
        </header>

        <p className="project-description">{project.description}</p>

        <ul className="stack-list" aria-label={`${project.name} technologies`}>
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>

        <ul className="feature-list">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>

        {project.note && <p className="project-note">{project.note}</p>}

        <footer className="project-card__footer">
          {project.github ? (
            <a
              className="project-link"
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              <IconGithub size={16} /> View repository <IconExternal size={14} />
              <span className="sr-only"> — {project.name} on GitHub (opens in a new tab)</span>
            </a>
          ) : (
            <span className="project-link project-link--muted">
              Local project — repository not public yet
            </span>
          )}

          <button
            type="button"
            className="project-preview-btn"
            onClick={() => onPreview(project)}
          >
            Inspect <span className="sr-only">{project.name} details</span>
          </button>
        </footer>
      </div>
    </article>
  )
}
