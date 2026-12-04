import { directions } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function Directions() {
  return (
    <section id="richting" className="section" aria-labelledby="richting-titel">
      <SectionHead
        eyebrow="Richting"
        title="Twee thema’s die ik verder wil trekken."
        titleId="richting-titel"
      />
      <div className="directions">
        {directions.map((item, index) => (
          <article
            key={item.title}
            className="direction"
            data-reveal
            style={{ '--stagger': index }}
          >
            <span className={index === 1 ? 'is-magenta' : undefined}>{item.kicker}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
