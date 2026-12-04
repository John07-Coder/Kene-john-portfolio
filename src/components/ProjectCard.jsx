import { useState } from 'react'

export default function ProjectCard({ project, index }) {
  const [active, setActive] = useState(0)
  const shot = project.shots[active]
  const number = String(index + 1).padStart(2, '0')

  return (
    <article
      id="project-panel"
      className={`project project--enter ${index % 2 === 1 ? 'project--alt' : ''}`}
      aria-labelledby="project-titel"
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
  )
}
