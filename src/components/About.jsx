import { profile } from '../data.js'
import SectionHead from './SectionHead.jsx'

export default function About() {
  return (
    <section id="over" className="section" aria-labelledby="over-titel">
      <SectionHead
        eyebrow="Over mij"
        title="Code die werkt, en daarna nóg beter wordt."
        titleId="over-titel"
      />
      <div className="about">
        <p className="about__lead" data-reveal style={{ '--stagger': 1 }}>
          Ik ben Kene John. Negentien, tweedejaars student Software Development
          op MBO 4. Ik maak het liefst een applicatie die iemand écht kan
          openen: boeken, toewijzen, bevestigen — niet alleen een scherm dat er
          af is.
        </p>
        <div className="about__grid">
          <article data-reveal style={{ '--stagger': 1 }}>
            <h3>Wat ik nu doe</h3>
            <p>
              Ik bouw met PHP en Laravel aan de backend, en met React, HTML en
              CSS aan de voorkant. Vier van die apps staan op GitHub: Kapsalon
              De Knip, een ticket-systeem met drie rollen, GeldGrip en SplitPay,
              om een rekening met een groep te delen. Daarnaast leer ik .NET.
            </p>
          </article>
          <article data-reveal style={{ '--stagger': 2 }}>
            <h3>Waar ik naartoe wil</h3>
            <p>
              Niet alleen features opleveren, maar software die veilig,
              onderhoudbaar en schaalbaar is. Daarom trekken cybersecurity en
              cloud me extra: authenticatie, rechten, deploy en de laag achter
              de interface.
            </p>
          </article>
        </div>
        <dl className="facts" data-reveal>
          <div>
            <dt>Opleiding</dt>
            <dd>MBO 4 Software Development</dd>
          </div>
          <div>
            <dt>Jaar</dt>
            <dd>2e leerjaar</dd>
          </div>
          <div>
            <dt>Leeftijd</dt>
            <dd>{profile.age}</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>Security &amp; cloud</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
