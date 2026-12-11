import { profile } from '../data.js'

export default function Contact() {
  return (
    <section id="contact" className="section section--contact" aria-labelledby="contact-titel">
      <div data-reveal>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-titel">Zin om iets te bouwen?</h2>
        <p className="contact__text">
          Open voor stage, een bijbaan of een junior opdracht. Stuur een mail —
          ik reageer snel.
        </p>
        <a className="btn btn--solid btn--lg" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </div>
    </section>
  )
}
