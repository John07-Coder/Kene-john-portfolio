import { useEffect, useRef, useState } from 'react'

export default function ProjectCard({ project, index }) {
  const [active, setActive] = useState(0)
  const cardRef = useRef(null)
  const canTilt = useRef(false)
  const shot = project.shots[active]
  const number = String(index + 1).padStart(2, '0')

  useEffect(() => {
    canTilt.current =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  const tilt = (event) => {
    const card = cardRef.current
    if (!card || !canTilt.current) return
    const box = card.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    card.classList.add('is-tilting')
    card.style.setProperty('--tilt-x', `${(-y * 8).toFixed(2)}deg`)
    card.style.setProperty('--tilt-y', `${(x * 11).toFixed(2)}deg`)
  }

  const rest = () => {
    const card = cardRef.current
    if (!card) return
    card.classList.remove('is-tilting')
    card.style.setProperty('--tilt-x', '0deg')
    card.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <div className="project-tilt">
    <article
      id="project-panel"
      ref={cardRef}
      className={`project project--enter ${index % 2 === 1 ? 'project--alt' : ''}`}
      aria-labelledby="project-titel"
      onPointerMove={tilt}
      onPointerLeave={rest}
    >
      <div className="project__media">
        <div className="project__stage">
          <img src={shot.src} alt={shot.alt} decoding="async" />
        </div>
        <div className="project__thumbs" role="group" aria-label="Schermafbeeldingen">
          {project.shots.map((item, shotIndex) => (
            <button
              key={item.src}
              type="button"
              className={shotIndex === active ? 'is-active' : undefined}
              aria-pressed={shotIndex === active}
              aria-label={item.label}
              onClick={() => setActive(shotIndex)}
            >
              <img src={item.src} alt="" decoding="async" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      <div className="project__body">
        <p className="project__index">{number}</p>
        <h3 id="project-titel">{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="project__tags">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <a className="btn btn--ghost" href={project.github} target="_blank" rel="noreferrer">
          {project.linkLabel ?? 'Bekijk op GitHub'}
        </a>
      </div>
    </article>
    </div>
  )
}
