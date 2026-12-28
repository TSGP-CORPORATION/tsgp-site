import React, { useState, useEffect } from 'react'
import { motion as Motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'
import './Hero.css'

// Put your images in the public folder and list them here
// position: which part of the photo stays in view (0% = top, 100% = bottom)
const HERO_IMAGES = [
  { src: '/hero.jpeg', position: 'center 10%' },
  { src: '/hero-1.jpeg', position: 'center 35%' },
  { src: '/hero-2.jpeg', position: 'center 0%' },
  { src: '/hero-3.jpeg', position: 'center 45%' },
  { src: '/hero-4.jpeg', position: 'center 10%' },
]

const SLIDE_DURATION = 5000 // 5 seconds

const Hero = () => {
  const { t } = useLanguage()
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_IMAGES.length)
    }, SLIDE_DURATION)

    return () => clearInterval(timer)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  }

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    },
    tap: {
      scale: 0.98
    }
  }

  return (
    <section className="hero" id="home">
      {HERO_IMAGES.map(({ src, position }, index) => (
        <div
          key={src}
          className={`hero-slide ${index === activeSlide ? 'active' : ''}`}
          aria-hidden="true"
        >
          <div
            className="hero-slide-image"
            style={{ backgroundImage: `url("${src}")`, backgroundPosition: position }}
          />
        </div>
      ))}
      <Motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Motion.h1
          className="hero-title"
          variants={itemVariants}
        >
          {t.hero.title}
          <span className="hero-subtitle-inline">{t.hero.subtitle}</span>
        </Motion.h1>

        <Motion.p
          className="hero-description"
          variants={itemVariants}
        >
          {t.hero.description}
        </Motion.p>

        <Motion.div
          className="hero-cta-group"
          variants={itemVariants}
        >
          <Motion.a
            href="#contact"
            className="hero-btn hero-btn-primary"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <span>{t.hero.primaryCta}</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 4.16669L13.3333 10L7.5 15.8334" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Motion.a>

          <Motion.a
            href="#services"
            className="hero-btn hero-btn-secondary"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            {t.hero.secondaryCta}
          </Motion.a>
        </Motion.div>
      </Motion.div>
    </section>
  )
}

export default Hero