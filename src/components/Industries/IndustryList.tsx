import { useState } from 'react'
import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'
import { useProjects } from '../../data/useProjects'
import './IndustryList.css'

const IndustryList = () => {
  const { t } = useLanguage()
  const { seeWork, discuss, texts } = t.industriesPage
  const [open, setOpen] = useState<string | null>(null)

  const projects = useProjects()

  return (
    <section className="industry-list">
      <div className="industry-list__inner">
        {t.home.industries.items.map(({ key, name }) => {
          const isOpen = open === key
          // Industries without a project yet simply show no card
          const project = projects.find((item) => item.sector === key)

          return (
            <div key={key} className={isOpen ? 'industry open' : 'industry'}>
              <h2>
                <button
                  type="button"
                  id={`${key}-button`}
                  aria-expanded={isOpen}
                  aria-controls={`${key}-panel`}
                  onClick={() => setOpen(isOpen ? null : key)}
                >
                  {name}
                  <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </h2>

              <div
                className="industry__panel"
                id={`${key}-panel`}
                role="region"
                aria-labelledby={`${key}-button`}
                hidden={!isOpen}
              >
                <p>{texts[key]}</p>
                <Link to="/contact-us" className="industry__link">
                  {discuss} ›
                </Link>

                {project && (
                  <article className="industry__story">
                    <div className="industry__story-text">
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <strong>{project.outcome}</strong>
                      <Link to="/our-work" className="industry__link">
                        {seeWork} ›
                      </Link>
                    </div>
                    {/* A dark panel shows if the picture is missing */}
                    <div className="industry__story-image" style={{ backgroundImage: `url("${project.image}")` }} />
                  </article>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default IndustryList