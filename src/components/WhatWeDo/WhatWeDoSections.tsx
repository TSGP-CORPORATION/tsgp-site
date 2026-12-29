import { useLanguage } from '../../i18n/LanguageContext'
import './WhatWeDoSections.css'

// Change this to the photo you want (file in the public folder)
const INTRO_PHOTO = '/what-we-do-1.jpeg'

export const PageIntro = () => {
  const { t } = useLanguage()
  const { title, intro } = t.whatWeDoPage

  return (
    <header className="wwd-intro" style={{ backgroundImage: `url("${INTRO_PHOTO}")` }}>
      <div className="wwd-inner">
        <p className="wwd-eyebrow">{t.home.whatWeDo.title}</p>
        <h1>{title}</h1>
        <p className="wwd-lead">{intro}</p>
        <nav className="wwd-jump">
          <a href="#consulting">{t.home.whatWeDo.branches[0].name} ↓</a>
          <a href="#ventures">{t.home.whatWeDo.branches[1].name} ↓</a>
        </nav>
      </div>
    </header>
  )
}

export const Consulting = () => {
  const { t } = useLanguage()
  const branch = t.home.whatWeDo.branches[0]

  return (
    <section className="wwd-section" id="consulting">
      <div className="wwd-inner">
        <p className="wwd-eyebrow">{branch.name}</p>
        <h2>{branch.headline}</h2>
        <p className="wwd-lead">{branch.text}</p>

        <div className="wwd-services">
          {Object.entries(t.solutions.details).map(([key, service]) => (
            <article key={key} className="wwd-service">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <details>
                <summary>{t.whatWeDoPage.included}</summary>
                <ul>
                  {service.services.map((item: string) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export const Ventures = () => {
  const { t } = useLanguage()
  const branch = t.home.whatWeDo.branches[1]
  const product = t.home.work.items.find((item) => item.title === 'YamoVite')

  return (
    <section className="wwd-section wwd-section--dark" id="ventures">
      <div className="wwd-inner">
        <p className="wwd-eyebrow">{branch.name}</p>
        <h2>{branch.headline}</h2>
        <p className="wwd-lead">{branch.text}</p>

        <ol className="wwd-path">
          {branch.services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ol>

        {product && (
          <article className="wwd-product">
            <p className="wwd-eyebrow">{t.whatWeDoPage.example}</p>
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <strong>{product.outcome}</strong>
          </article>
        )}
      </div>
    </section>
  )
}

export const Process = () => {
  const { t } = useLanguage()
  const { title, steps } = t.whatWeDoPage.process

  return (
    <section className="wwd-section wwd-section--grey">
      <div className="wwd-inner">
        <h2>{title}</h2>
        <ol className="wwd-steps">
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}