import { useState } from 'react'
import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'
import { useProjects } from '../../data/useProjects'
import './ProjectGrid.css'

const ProjectGrid = () => {
  const { t } = useLanguage()
  const { label, title, note, filters, discuss } = t.ourWorkPage
  const projects = useProjects()
  const [filter, setFilter] = useState<keyof typeof filters>('all')

  const visible = projects.filter((project) => filter === 'all' || project.sector === filter)
  // Only offer filters that have at least one project
  const keys = (Object.keys(filters) as (keyof typeof filters)[]).filter(
    (key) => key === 'all' || projects.some((project) => project.sector === key),
  )

  return (
    <section className="projects-grid">
      <div className="projects-grid__inner">
        <header className="projects-grid__header">
          <div>
            <p className="projects-grid__label">{label}</p>
            <h2>{title}</h2>
          </div>
          <p>{note}</p>
        </header>

        <div className="projects-grid__filters">
          {keys.map((key) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {filters[key]}
            </button>
          ))}
        </div>

        <div className="projects-grid__cards">
          {visible.map((project) => (
            <article key={project.title} className="project-card">
              {/* A dark panel shows if the picture is missing */}
              <div className="project-card__image" style={{ backgroundImage: `url("${project.image}")` }} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-card__meta">
                {project.category} · {project.outcome}
              </p>
              <Link to="/contact-us">{discuss} →</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectGrid
