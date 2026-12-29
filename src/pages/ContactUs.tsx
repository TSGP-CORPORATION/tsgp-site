import PageHero from '../components/PageHero/PageHero'
import Contact from '../components/contact/contact'
import FAQ from '../components/FAQ/FAQ'
import { useLanguage } from '../i18n/LanguageContext'

// Change this to the photo you want (file in the public folder)
const INTRO_PHOTO = '/contact.jpeg'

const ContactUs = () => {
  const { t } = useLanguage()
  const { title, intro } = t.contactPage

  return (
    <>
      <PageHero photo={INTRO_PHOTO} eyebrow={t.nav.links.contact} title={title} intro={intro} />
      <Contact />
      <FAQ />
    </>
  )
}

export default ContactUs
