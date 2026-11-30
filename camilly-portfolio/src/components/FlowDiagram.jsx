/** Diagrama de fluxo responsivo (horizontal no desktop, vertical no mobile). */
export default function FlowDiagram({ steps = [] }) {
  return (
    <ol className="flow" aria-label="Etapas do fluxo">
      {steps.map((s, i) => (
        <li key={s.title} className="flow__step" style={{ '--i': i }}>
          <div className="flow__node">
            <span className="flow__index">{String(i + 1).padStart(2, '0')}</span>
            <strong>{s.title}</strong>
            {s.detail && <span className="flow__detail">{s.detail}</span>}
          </div>
          {i < steps.length - 1 && <span className="flow__connector" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  )
}
