import { useLanguage } from '../i18n/LanguageContext'

// Single list of projects. Sector and picture follow the same order as the texts.
const DETAILS = [
  { sector: 'education', image: '/new-world.png' },
  { sector: 'hospitality', image: '/yamovite-logo.png' },
  { sector: 'retail', image: '/work/retail.jpg' },
  { sector: 'automotive', image: '/work/auto-parts.jpg' },
] as const

export const useProjects = () => {
  const { t } = useLanguage()

  return [...t.projects.items, ...t.home.work.items].map((project, index) => ({
    ...project,
    ...DETAILS[index],
  }))
}