import { useState } from 'react'
import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'
import { useProjects } from '../../data/useProjects'
import './SelectedWork.css'

const SelectedWork = () => {
  const { t } = useLanguage()
  const { title, count, link } = t.home.work
  const [active, setActive] = useState(0)
  const [missing, setMissing] = useState<string[]>([])

  const projects = useProjects()
  const { image } = projects[active]
  const hasImage = !missing.includes(image)

  return (
    <section className="work">
      <div className="work__inner">
        <div>
          <h2>{title}</h2>

          {/* All slides share one cell, so the height never jumps */}
          <div className="work__slides">
            {projects.map((project, index) => (
              <article key={project.title} className={index === active ? 'work__slide active' : 'work__slide'}>
                <p className="work__category">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="work__outcome">{project.outcome}</p>
              </article>
            ))}
          </div>

          <div className="work__dots">
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                aria-label={project.title}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
              />
            ))}
          </div>

          <p className="work__stat">
            <strong>{projects.length}</strong>
            {count}
          </p>

          <Link to="/our-work" className="work__link">
            {link} →
          </Link>
        </div>

        <div className="work__media">
          {hasImage ? (
            <img
              key={image}
              src={image}
              alt={projects[active].title}
              onError={() => setMissing((list) => [...list, image])}
            />
          ) : (
            <span aria-hidden="true">{projects[active].title}</span>
          )}
        </div>
      </div>
    </section>
  )
}

export default SelectedWork