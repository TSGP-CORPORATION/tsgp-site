import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'
import './IndustriesShowcase.css'

// One drawing per industry, matched by its key in translations.ts
const icons = {
  retail: 'M10 22h44l-4 36H14zM22 28V16a10 10 0 0 1 20 0v12',
  hospitality: 'M8 46h48v8H8zM12 46a20 20 0 0 1 40 0M32 26v-8M26 18h12',
  education: 'M32 10L4 24l28 14 28-14zM16 32v16c8 8 24 8 32 0V32M56 26v20',
  construction: 'M14 10h6v46h-6zM20 10h36v7H20zM46 17v14M38 31h16v12H38zM6 56h24',
  media: 'M10 10h36v44H14a4 4 0 0 1-4-4zM46 24h8v26a4 4 0 0 1-8 0M18 20h20v10H18zM18 38h20M18 46h14',
  other: 'M32 8a24 24 0 1 0 0 48 24 24 0 0 0 0-48zM32 22v20M22 32h20',
}

type CardProps = { icon: keyof typeof icons; name: string; to: string }

const Card = ({ icon, name, to }: CardProps) => (
  <li>
    <Link to={to} className="sectors__card">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d={icons[icon]} />
      </svg>
      <h3>{name}</h3>
    </Link>
  </li>
)

const IndustriesShowcase = () => {
  const { t } = useLanguage()
  const { title, intro, link, items, other } = t.home.industries

  return (
    <section className="sectors">
      <svg className="sectors__wave" viewBox="0 0 100 600" preserveAspectRatio="none" aria-hidden="true">
        <path d="M100 0H40C0 110 85 210 45 330S30 510 100 600z" />
      </svg>

      <div className="sectors__inner">
        <div className="sectors__text">
          <h2>{title}</h2>
          <p>{intro}</p>
          <Link to="/industries" className="sectors__button">
            {link}
          </Link>
        </div>

        <ul className="sectors__grid">
          {items.map((item) => (
            <Card key={item.key} icon={item.key} name={item.name} to="/industries" />
          ))}
          <Card icon="other" name={other.name} to="/contact-us" />
        </ul>
      </div>
    </section>
  )
}

export default IndustriesShowcase