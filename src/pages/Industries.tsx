import PageHero from '../components/PageHero/PageHero'
import IndustryList from '../components/Industries/IndustryList'
import { ContactInvite } from '../components/Home/HomeSections'
import { useLanguage } from '../i18n/LanguageContext'

// Change this to the photo you want (file in the public folder)
const INTRO_PHOTO = '/sectors.jpeg'

const Industries = () => {
  const { t } = useLanguage()
  const { title, intro } = t.industriesPage

  return (
    <>
      <PageHero photo={INTRO_PHOTO} eyebrow={t.home.industries.title} title={title} intro={intro} />
      <IndustryList />
      <ContactInvite />
    </>
  )
}

export default Industries