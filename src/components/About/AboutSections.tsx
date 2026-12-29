import { useLanguage } from '../../i18n/LanguageContext'
import { useProjects } from '../../data/useProjects'
import './AboutSections.css'

// Put these pictures in the public folder, or change the paths
const PHOTOS = {
  hero: '/hero.jpeg',
  card: '/hero-1.jpeg',
  small: '/hero-4.jpeg',
  team: '/team.jpeg',
}

const LEADERS = [
  { name: 'Tiojio Donfack Wilfried', role: 'ceo', photo: '/ceo.jpg' },
  { name: 'Tinfeh Oliver Chowaine', role: 'cto', photo: '/cto.jpeg' },
] as const

// A picture drawn as a background: a grey panel shows if the file is missing
const Photo = ({ src, className, label }: { src: string; className: string; label?: string }) => (
  <div
    className={`about-photo ${className}`}
    style={{ backgroundImage: `url("${src}")` }}
    role={label ? 'img' : undefined}
    aria-label={label}
  />
)

export const Greeting = () => {
  const { t } = useLanguage()
  const { side, hello, subtitle, scroll, statProjects, statBranches } = t.aboutPage
  const projects = useProjects()

  return (
    <header className="about-hello">
      <p className="about-hello__side">{side}</p>

      <div className="about-hello__text">
        
        <h1>{hello}</h1>
        <p>{subtitle}</p>
      </div>

      <Photo src={PHOTOS.hero} className="about-hello__photo" />
    </header>
  )
}

export const WhoWeAre = () => {
  const { t } = useLanguage()
  const { title, text, cardLabel, points } = t.aboutPage
  const projects = useProjects()

  return (
    <section className="about-who" id="who">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>

      <div className="about-who__card">
        <strong>{projects.length}</strong>
        <p>{cardLabel}</p>
        <Photo src={PHOTOS.card} className="about-who__card-photo" />
      </div>

      <div className="about-who__side">
        <Photo src={PHOTOS.small} className="about-who__small-photo" />
        <ul>
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export const Purpose = () => {
  const { t } = useLanguage()
  const { mission, vision, valuesTitle, values } = t.aboutPage

  return (
    <section className="about-section about-section--grey">
      <div className="about-inner">
        <div className="about-purpose">
          {[mission, vision].map((item) => (
            <article key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <h2>{valuesTitle}</h2>
        <ul className="about-values">
          {values.map((value) => (
            <li key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export const Team = () => {
  const { t } = useLanguage()
  const { teamTitle, teamText, leadersTitle } = t.aboutPage

  return (
    <section className="about-section">
      <div className="about-inner">
        <h2>{teamTitle}</h2>
        <p>{teamText}</p>
        <Photo src={PHOTOS.team} className="about-team-photo" label={teamTitle} />

        <h2>{leadersTitle}</h2>
        <div className="about-leaders">
          {LEADERS.map((leader) => (
            <figure key={leader.name}>
              <Photo src={leader.photo} className="about-leader-photo" label={leader.name} />
              <figcaption>
                <strong>{leader.name}</strong>
                <span>{t.about.roles[leader.role]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
