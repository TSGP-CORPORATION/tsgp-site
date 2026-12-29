import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { useLanguage } from '../../i18n/LanguageContext.js'
import './WhatWeDoShowcase.css'

// Change this to the photo you want (file in the public folder)
const PHOTO = '/what-we-do.jpeg'

const WhatWeDoShowcase = () => {
  const { t } = useLanguage()
  const { title, link, branches } = t.home.whatWeDo
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const showBranch = (index: number) => {
    const track = trackRef.current
    track?.scrollTo({ left: index * track.clientWidth })
  }

  // Keeps the tabs in step when the visitor swipes or scrolls
  const handleScroll = () => {
    const track = trackRef.current
    if (track) setActive(Math.round(track.scrollLeft / track.clientWidth))
  }

  return (
    <section className="offer">
      <div className="offer__inner">
        <div className="offer__media">
          <img src={PHOTO} alt="" loading="lazy" />
        </div>

        <div className="offer__content">
          <h2>{title}</h2>

          <div className="offer__tabs">
            {branches.map((branch, index) => (
              <button
                key={branch.name}
                type="button"
                aria-pressed={active === index}
                onClick={() => showBranch(index)}
              >
                {branch.name}
              </button>
            ))}
          </div>

          <div className="offer__track" ref={trackRef} onScroll={handleScroll} tabIndex={0}>
            {branches.map((branch) => (
              <article key={branch.name} className="offer__slide">
                <h3>{branch.headline}</h3>
                <p>{branch.text}</p>
                <ul>
                  {branch.services.map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <Link to="/what-we-do" className="offer__button">
            {link}
          </Link>
        </div>
      </div>
    </section>
  )
}

export default WhatWeDoShowcase