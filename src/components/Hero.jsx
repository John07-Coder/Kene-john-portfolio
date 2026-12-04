import KineticName from '../KineticName.jsx'
import { profile } from '../data.js'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__meta hero-enter" style={{ '--d': '0ms' }}>
        <span className="pulse" />
        Beschikbaar voor stage & junior opdrachten
      </div>
      <p className="hero__kicker hero-enter" style={{ '--d': '90ms' }}>
        Junior software developer · {profile.age} jaar
      </p>
      <KineticName />
      <p className="hero__hint hero-enter" style={{ '--d': '320ms' }}>
        Beweeg door de letters
      </p>
      <p className="hero__lead hero-enter" style={{ '--d': '380ms' }}>
        Tweedejaars student Software Development. Ik bouw webapps met PHP,
        Laravel en React — van een kapsalon waar je online boekt en een
        helpdesk met rollen tot GeldGrip en SplitPay, om een rekening met een
        groep te delen — en leer daarnaast .NET, cybersecurity en cloud.
      </p>
      <div className="hero__actions hero-enter" style={{ '--d': '480ms' }}>
        <a className="btn btn--solid" href="#projecten">
          Bekijk mijn projecten
        </a>
        <a className="btn btn--ghost" href="#contact">
          Laten we praten
        </a>
      </div>
    </section>
  )
}
