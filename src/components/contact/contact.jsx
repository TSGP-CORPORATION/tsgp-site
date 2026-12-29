import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { sendInquiry } from './sendInquiry'
import './contact.css'

const TYPES = ['consulting', 'product', 'partnership', 'general']

const Contact = () => {
  const { t } = useLanguage()
  const page = t.contactPage
  const { fields, placeholders } = t.contact
  const [type, setType] = useState('consulting')

  // The "area of interest" choices follow the type of inquiry
  const interests = type === 'consulting' ? Object.values(t.solutions.menu) : page.interests[type]
  const organizationRequired = type !== 'general'

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (key) => String(data.get(key) ?? '').trim()

    const rows = [
      [page.organization, value('organization')],
      [page.name, value('name')],
      [fields.email, value('email')],
      [fields.phone, value('phone')],
      [fields.interest, value('interest')],
    ]
    const lines = rows.filter(([, text]) => text).map(([label, text]) => `${label}: ${text}`)

    sendInquiry(
      event.nativeEvent.submitter?.value,
      `${page.types[type].name} · ${value('interest')}`,
      [...lines, '', value('message')],
    )
  }

  const details = [
    { Icon: MapPin, title: t.contact.address, lines: t.contact.addressLines },
    { Icon: Phone, title: t.contact.phoneLabel, lines: ['+237 699 585 467', '+237 671 557 155'] },
    { Icon: Mail, title: t.contact.emailLabel, lines: ['tsgp-corporation@gmail.com', 'contact@tsgp-corporation.com'] },
    { Icon: Clock, title: t.contact.hours, lines: t.contact.hoursLines },
  ]

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="contact-question" id="inquiry-type">{page.choose}</h2>
        <div className="contact-types" role="group" aria-labelledby="inquiry-type">
          {TYPES.map((key) => (
            <button key={key} type="button" className="contact-type" aria-pressed={type === key} onClick={() => setType(key)}>
              <strong>{page.types[key].name}</strong>
              <span>{page.types[key].text}</span>
            </button>
          ))}
        </div>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label className="form-group">
              <span>
                {page.organization}
                {!organizationRequired && ` (${page.optional})`}
              </span>
              <input name="organization" autoComplete="organization" required={organizationRequired} />
            </label>

            <label className="form-group">
              <span>{page.name}</span>
              <input name="name" autoComplete="name" required />
            </label>

            <div className="form-row">
              <label className="form-group">
                <span>{fields.email}</span>
                <input type="email" name="email" autoComplete="email" placeholder={placeholders.email} required />
              </label>
              <label className="form-group">
                <span>{fields.phone} ({page.optional})</span>
                <input type="tel" name="phone" autoComplete="tel" placeholder={placeholders.phone} />
              </label>
            </div>

            {/* key: a new inquiry type starts with an empty choice */}
            <label className="form-group">
              <span>{fields.interest}</span>
              <select key={type} name="interest" defaultValue="" required>
                <option value="" disabled>{placeholders.interest}</option>
                {interests.map((interest) => (
                  <option key={interest}>{interest}</option>
                ))}
              </select>
            </label>

            <label className="form-group">
              <span>{fields.message}</span>
              <textarea name="message" rows={5} placeholder={placeholders.message} required />
            </label>

            <div className="contact-actions">
              <button type="submit" value="email" className="form-submit">{page.sendEmail}</button>
              <button type="submit" value="whatsapp" className="form-submit form-submit--outline">{page.sendWhatsapp}</button>
            </div>
            <p className="contact-hint">{page.hint}</p>
          </form>

          <aside className="contact-info">
            <h3>{t.contact.infoTitle}</h3>
            {details.map(({ Icon, title, lines }) => (
              <div key={title} className="contact-info-item">
                <Icon size={22} aria-hidden="true" />
                <div>
                  <h4>{title}</h4>
                  {lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  )
}

export default Contact