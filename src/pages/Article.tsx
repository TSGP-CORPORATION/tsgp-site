import { Link, Navigate, useParams } from 'react-router'
import PageHero from '../components/PageHero/PageHero'
import { ContactInvite } from '../components/Home/HomeSections'
import { useLanguage } from '../i18n/LanguageContext'
import { articles } from '../data/articles'
import './Insights.css'

const Article = () => {
  const { slug } = useParams()
  const { t, language } = useLanguage()
  const article = articles.find((item) => item.slug === slug)

  if (!article) return <Navigate to="/insights" replace />

  const text = article[language]

  return (
    <>
      <PageHero photo={article.photo} eyebrow={text.tags} title={text.title} intro={text.summary} />

      <article className="article">
        <p className="article__lead">{text.lead}</p>

        {text.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.points && (
              <ul>
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <blockquote>{text.quote}</blockquote>
        <p>{text.closing}</p>
        <Link to="/insights" className="article__back">
          ← {t.insightsPage.back}
        </Link>
      </article>

      <ContactInvite />
    </>
  )
}

export default Article
