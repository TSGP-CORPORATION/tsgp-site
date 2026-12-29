// The only place that knows how an inquiry is delivered.
// To send through a server later, change this file only.
const EMAIL = 'tsgpcorporation@gmail.com'
const WHATSAPP = '237699585467'

export const sendInquiry = (channel, subject, lines) => {
  const body = lines.join('\n')

  if (channel === 'whatsapp') {
    const text = encodeURIComponent(`${subject}\n\n${body}`)
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, '_blank', 'noopener')
    return
  }

  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}