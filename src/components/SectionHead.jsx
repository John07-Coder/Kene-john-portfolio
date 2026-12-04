export default function SectionHead({ eyebrow, title, titleId }) {
  return (
    <div className="section__head" data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={titleId}>{title}</h2>
    </div>
  )
}
