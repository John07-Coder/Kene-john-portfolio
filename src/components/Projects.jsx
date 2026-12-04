import { useState } from 'react'
import { projects } from '../data.js'
import Pagination from './Pagination.jsx'
import ProjectCard from './ProjectCard.jsx'
import SectionHead from './SectionHead.jsx'

export default function Projects() {
  const [page, setPage] = useState(0)
  const project = projects[page]

  return (
    <section id="projecten" className="section" aria-labelledby="projecten-titel">
      <div className="projects__top">
        <SectionHead
          eyebrow="Projecten"
          title="Drie apps die ik zelf heb gebouwd."
          titleId="projecten-titel"
        />
        <Pagination
          page={page}
          count={projects.length}
          onPage={setPage}
          controls="project-panel"
          label="Projecten, bovenaan"
        />
      </div>
      <p className="sr-only" aria-live="polite">
        Project {page + 1} van {projects.length}: {project.title}
      </p>
      <ProjectCard key={project.title} project={project} index={page} />
      <Pagination
        page={page}
        count={projects.length}
        onPage={setPage}
        controls="project-panel"
        label="Projecten, onderaan"
      />
    </section>
  )
}
