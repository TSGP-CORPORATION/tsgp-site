import { useState } from 'react'
import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'
import './SelectedWork.css'

// One picture per project, in the same order as the projects. Files go in public/work/
const IMAGES = [
  '/work/new-world.jpg',
  '/work/yamovite.jpg',
  '/work/retail.jpg',
  '/work/auto-parts.jpg',
]

const SelectedWork = () => {
  const { t } = useLanguage()
  const { title, count, link, items } = t.home.work
  const [active, setActive] = useState(0)
  const [missing, setMissing] = useState<string[]>([])

  // Delivered projects first, then the ones still being built
  const projects = [...t.projects.items, ...items]
  const image = IMAGES[active]
  const hasImage = image !== undefined && !missing.includes(image)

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
