import { useState, type KeyboardEvent } from 'react'
import { PROJECTS, type Project, type ProjectCategory } from '../data/site'
import ProjectCard from './ProjectCard'
import ProjectPreviewDialog from './ProjectPreviewDialog'

type FilterId = 'all' | ProjectCategory

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'aiml', label: 'AI & ML' },
]

export default function Projects() {
  const [filter, setFilter] = useState<FilterId>('all')
  const [previewProject, setPreviewProject] = useState<Project | null>(null)

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter)

  const countFor = (id: FilterId) =>
    id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === id).length

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const currentIdx = FILTERS.findIndex((f) => f.id === filter)
    const last = FILTERS.length - 1
    let nextIdx = currentIdx
    if (event.key === 'ArrowRight') nextIdx = currentIdx === last ? 0 : currentIdx + 1
    if (event.key === 'ArrowLeft') nextIdx = currentIdx === 0 ? last : currentIdx - 1
    if (event.key === 'Home') nextIdx = 0
    if (event.key === 'End') nextIdx = last
    setFilter(FILTERS[nextIdx].id)
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')
    buttons[nextIdx]?.focus()
  }

  return (
    <section className="section section-anchor" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="projects-header">
          <div className="section-heading">
            <h2 id="projects-title">Four projects, built end to end.</h2>
            <p className="section-subtitle">
              Published repositories are linked. Local work is clearly marked and no live demo is implied.
            </p>
          </div>

          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filter projects by category"
            onKeyDown={onTabKeyDown}
          >
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                className="filter-tab"
                aria-selected={filter === item.id}
                tabIndex={filter === item.id ? 0 : -1}
                onClick={() => setFilter(item.id)}
              >
                {item.label} <span className="filter-count">{countFor(item.id)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard
              project={project}
              key={project.id}
              onPreview={setPreviewProject}
            />
          ))}
        </div>
      </div>

      <ProjectPreviewDialog
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  )
}
