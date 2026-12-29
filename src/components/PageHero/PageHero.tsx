import type { ReactNode } from 'react'
import './PageHero.css'

type PageHeroProps = {
  photo: string // file in the public folder
  eyebrow: string
  title: string
  intro: string
  children?: ReactNode // optional buttons
}

// Shared photo introduction for inner pages
const PageHero = ({ photo, eyebrow, title, intro, children }: PageHeroProps) => (
  <header className="page-hero" style={{ backgroundImage: `url("${photo}")` }}>
    <div className="page-hero__inner">
      <p className="page-hero__eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-hero__intro">{intro}</p>
      {children}
    </div>
  </header>
)

export default PageHero
