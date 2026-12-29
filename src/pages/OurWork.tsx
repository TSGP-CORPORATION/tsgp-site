import { Link } from 'react-router'
import PageHero from '../components/PageHero/PageHero'
import ProjectGrid from '../components/OurWork/ProjectGrid'
import ClientVoices from '../components/OurWork/ClientVoices'
import { ContactInvite } from '../components/Home/HomeSections'
import { useLanguage } from '../i18n/LanguageContext'

// Change this to the photo you want (file in the public folder)
const INTRO_PHOTO = '/our-work.jpeg'

const OurWork = () => {
  const { t } = useLanguage()
  const { heading, text, button } = t.ourWorkPage

  return (
    <>
      <PageHero photo={INTRO_PHOTO} eyebrow={t.nav.links.projects} title={heading} intro={text}>
        <Link to="/what-we-do" className="page-hero__button">
          {button}
        </Link>
      </PageHero>
      <ProjectGrid />
      <ClientVoices />
      <ContactInvite />
    </>
  )
}

export default OurWork