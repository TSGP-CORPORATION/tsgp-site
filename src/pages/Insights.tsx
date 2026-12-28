import { useLanguage } from '../i18n/LanguageContext'
import './Insights.css'

const Insights = () => {
  const { t } = useLanguage()

  return (
    <section className="insights">
      <h1>{t.insights.title}</h1>
      <p>{t.insights.text}</p>
    </section>
  )
}

export default Insights
