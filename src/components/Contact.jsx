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
    if (honey !== '') return
    setStatus('sending')

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          message: fields.message,
          _subject: 'Nieuw bericht via je portfolio',
          _replyto: fields.email,
          _template: 'table',
        }),
      })
      const data = await response.json()
      if (!response.ok || (data.success !== true && data.success !== 'true')) {
        if (/activat/i.test(String(data.message || ''))) {
          setStatus('activate')
          return
        }
        throw new Error('not sent')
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
          Open voor stage, een bijbaan of een junior opdracht. Laat een bericht
          achter, dan mail ik je terug.
        </p>
        <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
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
          <p className={`form-status${status === 'error' ? ' form-status--error' : ''}`} role="status">
            {status === 'sent' && 'Verstuurd. Ik lees het en mail je terug.'}
            {status === 'activate' &&
              'Bijna. De eerste keer moet ik een bevestigingsmail openen. Daarna komen berichten hier aan.'}
            {status === 'error' && `Versturen lukte niet. Mail me op ${profile.email}.`}
          </p>
        </form>
      </div>
    </section>
  )
}
