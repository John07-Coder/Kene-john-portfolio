import { skills } from '../data.js'
import { languages } from '../languages.js'
import LanguageSlider from './LanguageSlider.jsx'
import SectionHead from './SectionHead.jsx'

export default function Stack() {
  return (
    <section id="stack" className="section" aria-labelledby="stack-titel">
      <SectionHead
        eyebrow="Stack"
        title="Talen en tools waarmee ik bouw."
        titleId="stack-titel"
      />
      <LanguageSlider />
      <ul className="stack-list" aria-label="Alles waarmee ik werk">
        {languages.map((language) => (
          <li key={language.name}>{language.name}</li>
        ))}
      </ul>
      <div className="skills">
        {skills.map((skill, index) => (
          <article key={skill.name} className="skill" data-reveal style={{ '--stagger': index }}>
            <span className="skill__tag">{skill.tag}</span>
            <h3>{skill.name}</h3>
            <p>{skill.note}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
