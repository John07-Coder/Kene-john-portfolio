import { useState } from 'react'
import { profile } from '../data.js'

const empty = { name: '', email: '', message: '' }

export default function Contact() {
  const [fields, setFields] = useState(empty)
  const [honey, setHoney] = useState('')
  const [status, setStatus] = useState('idle')

  const onChange = (event) => {
    const { name, value } = event.target
    setFields((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (honey !== '' || status === 'sending') return

    setStatus('sending')
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: fields.name,
            email: fields.email,
            message: fields.message,
            _subject: `Bericht via portfolio van ${fields.name}`,
            _template: 'table',
            _captcha: 'false',
          }),
        },
      )
      const result = await response.json()
      if (!response.ok || String(result.success) !== 'true') {
        throw new Error(result.message || 'Versturen lukte niet.')
      }
      setFields(empty)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section section--contact" aria-labelledby="contact-titel">
      <div data-reveal>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-titel">Zin om iets te bouwen?</h2>
        <p className="contact__text">
          Open voor stage, een bijbaan of een junior opdracht. Vul het formulier
          in en klik op verstuur. Het bericht komt dan direct in mijn inbox.
        </p>
        <form className="contact-form" onSubmit={onSubmit}>
          <label>
            Naam
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              value={fields.name}
              onChange={onChange}
            />
          </label>
          <label>
            E-mail
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              value={fields.email}
              onChange={onChange}
            />
          </label>
          <label>
            Bericht
            <textarea
              name="message"
              required
              minLength={10}
              rows={6}
              value={fields.message}
              onChange={onChange}
            />
          </label>
          <label className="contact-form__honey" aria-hidden="true">
            Laat dit veld leeg
            <input
              name="_honey"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honey}
              onChange={(event) => setHoney(event.target.value)}
            />
          </label>
          <button className="btn btn--solid" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Bezig met versturen' : 'Verstuur bericht'}
          </button>
          <p
            className={`form-status${status === 'error' ? ' form-status--error' : ''}`}
            role="status"
          >
            {status === 'sent' && 'Verstuurd. Ik heb je bericht ontvangen.'}
            {status === 'error' &&
              'Versturen lukte niet. Probeer het nog een keer.'}
          </p>
          <p className="contact__fallback">
            Liever zelf mailen? Stuur dan naar{' '}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        </form>
      </div>
    </section>
  )
}
