import { useEffect, useRef } from 'react'
import type { Project } from '../data/site'
import { IconClose, IconExternal, IconGithub } from './Icons'

type ProjectPreviewDialogProps = {
  project: Project | null
  onClose: () => void
}

export default function ProjectPreviewDialog({ project, onClose }: ProjectPreviewDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.showModal()
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  // Fallback for browsers without native closedby="any" support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const onBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      if (!inside) dialog.close()
    }

    dialog.addEventListener('click', onBackdropClick)
    return () => dialog.removeEventListener('click', onBackdropClick)
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="dialog-project-title"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <div className="project-dialog__inner">
          <div className="project-dialog__top">
            <div>
              <h3 id="dialog-project-title">{project.name}</h3>
              <p className="project-dialog__meta">
                {project.categoryLabel} · {project.statusLabel}
              </p>
            </div>
            <button
              type="button"
              className="project-dialog__close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project preview"
            >
              <IconClose size={20} />
            </button>
          </div>

          <img
            className="project-dialog__image"
            src={project.image}
            alt={project.imageAlt}
            width="1200"
            height="750"
          />

          <p className="project-dialog__desc">{project.description}</p>

          <ul className="stack-list" aria-label={`${project.name} technologies`}>
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>

          <ul className="feature-list">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>

          {project.note && <p className="project-note">{project.note}</p>}

          <div className="project-dialog__actions">
            {project.github ? (
              <a
                className="btn btn--primary"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <IconGithub size={17} /> View on GitHub <IconExternal size={14} />
              </a>
            ) : (
              <span className="project-link project-link--muted">
                Local project — repository not public yet
              </span>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
