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

  const onSubmit = (event) => {
    event.preventDefault()
    if (honey !== '') return

    const subject = encodeURIComponent(`Bericht via portfolio van ${fields.name}`)
    const body = encodeURIComponent(
      `Naam: ${fields.name}\nE-mail: ${fields.email}\n\n${fields.message}`,
    )
    setFields(empty)
    setStatus('sent')
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section section--contact" aria-labelledby="contact-titel">
      <div data-reveal>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-titel">Zin om iets te bouwen?</h2>
        <p className="contact__text">
          Open voor stage, een bijbaan of een junior opdracht. Vul het formulier
          in. Je mailprogramma opent daarna met het bericht, klaar om te
          versturen.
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
          <button className="btn btn--solid" type="submit">
            Verstuur bericht
          </button>
          <p className="form-status" role="status">
            {status === 'sent' &&
              'Je mailprogramma is geopend. Verstuur dat bericht, dan komt het bij mij aan.'}
          </p>
          <p className="contact__fallback">
            Lukt het mailprogramma niet? Mail dan naar{' '}
            <a href={`mailto:${profile.email}`}>{profile.email}</a>.
          </p>
        </form>
      </div>
    </section>
  )
}
