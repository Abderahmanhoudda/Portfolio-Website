import { PROJECTS } from '../data/site'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section className="section section-anchor" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">03 / Selected work</p>
          <h2 id="projects-title">Four projects, built end to end.</h2>
          <p className="section-subtitle">
            Published repositories are linked. Local work is clearly marked and no live demo is implied.
          </p>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((project) => <ProjectCard project={project} key={project.id} />)}
        </div>
      </div>
    </section>
  )
}
