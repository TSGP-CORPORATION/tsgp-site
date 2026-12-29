import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'
import './ClientVoices.css'

const ClientVoices = () => {
  const { t } = useLanguage()
  const { heading, label, titleLine1, titleLine2, description, cta, items } = t.testimonials

  return (
    <section className="voices">
      <header className="voices__header">
        <h2>{heading}</h2>
        <p>{description}</p>
        <Link to="/contact-us" className="voices__button">
          {cta}
        </Link>
      </header>

      <div className="voices__panel">
        <div className="voices__summary">
          <span className="voices__label">{label}</span>
          <h3>
            {titleLine1} {titleLine2}
          </h3>
        </div>

        {/* One card per real testimonial: add new ones in translations.ts */}
        <ul className="voices__cards">
          {items.map((item) => (
            <li key={item.text}>
              <figure>
                <blockquote>“{item.text}”</blockquote>
                <figcaption>
                  <span className="voices__avatar" aria-hidden="true">
                    {item.authorName.charAt(0)}
                  </span>
                  <span>
                    <strong>{item.authorName}</strong>
                    <small>{item.authorRole}</small>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ClientVoices
