import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'
import './HomeSections.css'

// Change this to the photo you want (file in the public folder)
const INTRO_PHOTO = '/who-section.jpeg'

type SectionProps = {
  title: string
  children: ReactNode
  link?: { to: string; label: string }
  tone?: 'light' | 'grey'
}

// Shared frame: every home section has a title, content and an optional link.
const Section = ({ title, children, link, tone = 'light' }: SectionProps) => (
  <section className={`home-section home-section--${tone}`}>
    <div className="home-section__inner">
      <h2>{title}</h2>
      {children}
      {link && (
        <Link to={link.to} className="home-section__link">
          {link.label} →
        </Link>
      )}
    </div>
  </section>
)

const Cards = ({ items }: { items: readonly { title: string; text: string }[] }) => (
  <div className="home-grid">
    {items.map((item) => (
      <article key={item.title} className="home-card">
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </article>
    ))}
  </div>
)

export const Introduction = () => {
  const { t } = useLanguage()
  const { title, text, link } = t.home.intro

  return (
    <section className="home-intro">
      <div className="home-intro__inner">
        <div className="home-intro__text">
          <h2>{title}</h2>
          <p>{text}</p>
          <Link to="/about-us" className="home-intro__link">
            {link} →
          </Link>
        </div>
        <div className="home-intro__photo">
          <img src={INTRO_PHOTO} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

export const WhyTsgp = () => {
  const { t } = useLanguage()
  const { title, items } = t.home.why

  return (
    <Section title={title}>
      <Cards items={items} />
    </Section>
  )
}

export const ContactInvite = () => {
  const { t } = useLanguage()
  const { title, button } = t.home.contact

  return (
    <section className="home-invite">
      <div className="home-invite__inner">
        <h2>{title}</h2>
        <Link to="/contact-us" className="home-invite__button">
          {button}
        </Link>
      </div>
    </section>
  )
}