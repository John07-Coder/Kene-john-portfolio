import { useState } from 'react'
import { languages } from '../languages.js'

function Logo({ path }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={path} />
    </svg>
  )
}

function LogoList({ hidden = false }) {
  return (
    <ul className="lang-slider__list" aria-hidden={hidden || undefined}>
      {languages.map((language) => (
        <li
          key={`${hidden ? 'copy-' : ''}${language.name}`}
          className={`lang-slider__item ${language.wordmark ? 'lang-slider__item--mark' : ''}`}
        >
          <Logo path={language.path} />
          <span className={language.wordmark ? 'sr-only' : undefined}>{language.name}</span>
        </li>
      ))}
    </ul>
  )
}

export default function LanguageSlider() {
  const [paused, setPaused] = useState(false)
  const [reduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  if (reduced) {
    return (
      <div className="lang-slider lang-slider--static" data-reveal>
        <LogoList />
      </div>
    )
  }

  return (
    <div className="lang-slider" data-reveal>
      <div className={`lang-slider__viewport ${paused ? 'is-paused' : ''}`}>
        <div className="lang-slider__track">
          <LogoList />
          <LogoList hidden />
        </div>
      </div>
      <button
        className="lang-slider__pause"
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? 'Afspelen' : 'Pauzeren'}
      </button>
    </div>
  )
}
