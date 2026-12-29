import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext'
import './WorkIntro.css'

// One large and two small pictures (files in the public folder)
const PHOTOS = ['/hero-1.jpeg', '/hero-4.jpeg', '/hero-2.jpeg']

const WorkIntro = () => {
  const { t } = useLanguage()
  const { heading, headingSoft, text, button } = t.ourWorkPage

  return (
    <header className="work-intro">
      <div className="work-intro__inner">
        <div className="work-intro__card">
          <p className="work-intro__crumb">
            <Link to="/">{t.nav.links.home}</Link> / {t.nav.links.projects}
          </p>
          <h1>
            {heading} <span>{headingSoft}</span>
          </h1>
          <p>{text}</p>
          <Link to="/what-we-do" className="work-intro__button">
            {button}
          </Link>
        </div>

        <div className="work-intro__photos">
          {PHOTOS.map((photo) => (
            <div key={photo} style={{ backgroundImage: `url("${photo}")` }} />
          ))}
        </div>
      </div>
    </header>
  )
}

export default WorkIntro
