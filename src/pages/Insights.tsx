import { Link } from 'react-router'
import PageHero from '../components/PageHero/PageHero'
import { ContactInvite } from '../components/Home/HomeSections'
import { useLanguage } from '../i18n/LanguageContext'
import { articles } from '../data/articles'
import './Insights.css'

// Change this to the photo you want (file in the public folder)
const INTRO_PHOTO = '/insights.jpeg'

const Insights = () => {
  const { t, language } = useLanguage()
  const { title, intro, series, read } = t.insightsPage

  return (
    <>
      <PageHero photo={INTRO_PHOTO} eyebrow={t.nav.links.insights} title={title} intro={intro} />

      <section className="insights">
        <div className="insights__inner">
          <p className="insights__series">{series}</p>
          {articles.map((article) => {
            const text = article[language]

            return (
              <article key={article.slug} className="insight-card">
                <div className="insight-card__image" style={{ backgroundImage: `url("${article.photo}")` }} />
                <div className="insight-card__text">
                  <p className="insight-card__tags">{text.tags}</p>
                  <h2>{text.title}</h2>
                  <p>{text.summary}</p>
                  <Link to={`/insights/${article.slug}`}>{read} →</Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <ContactInvite />
    </>
  )
}

export default Insights