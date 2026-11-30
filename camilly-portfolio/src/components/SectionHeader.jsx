import Reveal from './Reveal'

export default function SectionHeader({ index, eyebrow, title, intro, id }) {
  return (
    <Reveal className="section-header">
      <p className="eyebrow">
        <span className="eyebrow__index">{index}</span>
        <span className="eyebrow__line" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {intro && <p className="section-intro">{intro}</p>}
    </Reveal>
  )
}
