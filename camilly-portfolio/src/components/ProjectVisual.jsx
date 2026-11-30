/**
 * Ilustrações técnicas próprias (SVG) para cada projeto.
 * São representações conceituais — não simulam telas reais de sistemas.
 */

const Defs = ({ id }) => (
  <defs>
    <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" style={{ stopColor: 'var(--violet)' }} />
      <stop offset="55%" style={{ stopColor: 'var(--magenta)' }} />
      <stop offset="100%" style={{ stopColor: 'var(--blue)' }} />
    </linearGradient>
    <linearGradient id={`gl-${id}`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" style={{ stopColor: 'var(--blue)', stopOpacity: 0 }} />
      <stop offset="50%" style={{ stopColor: 'var(--blue)', stopOpacity: 0.9 }} />
      <stop offset="100%" style={{ stopColor: 'var(--blue)', stopOpacity: 0 }} />
    </linearGradient>
  </defs>
)

function DocumentArt({ id }) {
  return (
    <>
      <rect x="120" y="30" width="160" height="200" rx="10" className="art-surface" />
      {[64, 84, 104].map((y, i) => (
        <rect key={y} x="142" y={y} width={i === 0 ? 70 : 116} height="7" rx="3.5" className="art-line" />
      ))}
      <rect x="142" y="128" width="116" height="44" rx="6" className="art-box" stroke={`url(#g-${id})`} />
      <rect x="152" y="140" width="50" height="6" rx="3" className="art-line art-line--hl" />
      <rect x="152" y="154" width="80" height="6" rx="3" className="art-line" />
      <path d="M150 204c10-12 18 8 28-2s16-10 24 0" className="art-sign" stroke={`url(#g-${id})`} />
      <rect x="112" y="60" width="176" height="3" className="art-scan" fill={`url(#gl-${id})`} />
      <circle cx="318" cy="186" r="24" className="art-surface" />
      <circle cx="318" cy="180" r="7" className="art-stroke" />
      <path d="M306 198c3-7 21-7 24 0" className="art-stroke" />
      <path d="M298 168v-6h6M332 162h6v6M338 204v6h-6M304 210h-6v-6" className="art-corner" />
    </>
  )
}

function PortalArt({ id, labels }) {
  const L = labels && labels.length === 4 ? labels : ['SUP', 'CTB', 'FIN', '...']
  const nodes = [
    [80, 70, L[0]],
    [80, 190, L[1]],
    [320, 70, L[2]],
    [320, 190, L[3]],
  ]
  return (
    <>
      {nodes.map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} L200 130`} className="art-link" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      {nodes.map(([x, y, t]) => (
        <g key={t}>
          <rect x={x - 30} y={y - 18} width="60" height="36" rx="8" className="art-surface" />
          <text x={x} y={y + 4} className="art-label">
            {t}
          </text>
        </g>
      ))}
      <rect x="150" y="96" width="100" height="68" rx="12" className="art-box" stroke={`url(#g-${id})`} />
      <text x="200" y="126" className="art-label art-label--strong">
        {labels ? 'hub' : 'portal'}
      </text>
      <text x="200" y="144" className="art-label art-label--muted">
        {labels ? 'integração' : 'django'}
      </text>
    </>
  )
}

function WaveArt({ id }) {
  const pts = Array.from({ length: 60 }, (_, i) => {
    const x = 30 + i * 5.8
    const anomaly = i > 36 && i < 44
    const amp = anomaly ? 46 : 14 + Math.sin(i * 0.7) * 6
    const y = 130 + Math.sin(i * 1.3) * amp
    return `${x.toFixed(1)},${y.toFixed(1)}`
  })
  return (
    <>
      <line x1="30" y1="130" x2="372" y2="130" className="art-axis" />
      <polyline points={pts.join(' ')} className="art-wave" stroke={`url(#g-${id})`} />
      <rect x="236" y="70" width="50" height="120" rx="8" className="art-alert" />
      <text x="261" y="62" className="art-label art-label--alert">
        anomalia
      </text>
      <text x="40" y="220" className="art-label art-label--muted art-label--left">
        sinal acústico · ESP32
      </text>
    </>
  )
}

function SensorArt({ id }) {
  const gauges = [
    [100, 'TEMP'],
    [200, 'UMID'],
    [300, 'PRESS'],
  ]
  return (
    <>
      {gauges.map(([cx, label], i) => (
        <g key={label}>
          <circle cx={cx} cy="120" r="38" className="art-track" />
          <circle
            cx={cx}
            cy="120"
            r="38"
            className="art-gauge"
            stroke={`url(#g-${id})`}
            strokeDasharray={`${[150, 110, 180][i]} 240`}
            transform={`rotate(-90 ${cx} 120)`}
            style={{ animationDelay: `${i * 0.5}s` }}
          />
          <text x={cx} y="125" className="art-label">
            {label}
          </text>
        </g>
      ))}
      <rect x="140" y="188" width="120" height="30" rx="15" className="art-surface" />
      <circle cx="160" cy="203" r="5" className="art-blink" />
      <text x="208" y="208" className="art-label art-label--muted">
        tempo real
      </text>
    </>
  )
}

function LeafArt({ id }) {
  return (
    <>
      <path
        d="M200 50c-56 34-70 92-44 136 30-8 76-46 82-104 2-14-12-34-38-32z"
        className="art-leaf"
        stroke={`url(#g-${id})`}
      />
      <path d="M156 186c18-40 40-74 70-110M180 136l-18-6M196 112l-18-10M200 150l24-2M214 122l22-4" className="art-stroke" />
      <path d="M122 40v-12h12M266 28h12v12M278 196v12h-12M134 208h-12v-12" className="art-corner" />
      <rect x="248" y="210" width="96" height="26" rx="6" className="art-surface" />
      <text x="296" y="227" className="art-label">
        planta · 0.00
      </text>
    </>
  )
}

function ChartArt({ id }) {
  const bars = [60, 95, 72, 120, 104, 150, 132]
  return (
    <>
      {[70, 110, 150, 190].map((y) => (
        <line key={y} x1="50" y1={y} x2="350" y2={y} className="art-axis art-axis--soft" />
      ))}
      {bars.map((h, i) => (
        <rect
          key={i}
          x={64 + i * 42}
          y={210 - h}
          width="24"
          height={h}
          rx="5"
          className="art-bar"
          fill={`url(#g-${id})`}
          style={{ animationDelay: `${i * 0.08}s` }}
        />
      ))}
      <polyline
        points={bars.map((h, i) => `${76 + i * 42},${200 - h}`).join(' ')}
        className="art-trend"
        style={{ stroke: 'var(--blue)' }}
      />
    </>
  )
}


function TvArt({ id }) {
  return (
    <>
      <rect x="90" y="40" width="220" height="140" rx="10" className="art-surface" />
      <rect x="104" y="54" width="192" height="112" rx="4" className="art-box" stroke={`url(#g-${id})`} />
      <path d="M180 196h40M200 180v16" className="art-stroke" />
      <rect x="236" y="118" width="70" height="40" rx="4" className="art-surface" />
      {[126, 136, 146].map((y, i) => (
        <rect key={y} x="244" y={y} width={i === 0 ? 38 : 54} height="4" rx="2" className={i === 0 ? 'art-line art-line--hl' : 'art-line'} />
      ))}
      <path d="M228 110v-6h6M308 104h6v6M314 160v6h-6M234 166h-6v-6" className="art-corner" />
      <rect x="228" y="112" width="86" height="2" className="art-scan" fill={`url(#gl-${id})`} />
      <rect x="40" y="206" width="120" height="28" rx="6" className="art-surface" />
      <text x="100" y="224" className="art-label">relatório ✓</text>
    </>
  )
}

function PartsArt({ id }) {
  const pts = [[70, 70, 'FILIAL A'], [330, 70, 'FILIAL B'], [200, 200, 'FILIAL C']]
  return (
    <>
      <path d="M70 70 L330 70 L200 200 Z" className="art-link" />
      {pts.map(([x, y, t]) => (
        <g key={t}>
          <rect x={x - 42} y={y - 20} width="84" height="40" rx="8" className="art-surface" />
          <text x={x} y={y + 4} className="art-label">{t}</text>
        </g>
      ))}
      <rect x="170" y="104" width="60" height="44" rx="6" className="art-box" stroke={`url(#g-${id})`} />
      <path d="M170 116h60M200 104v12" className="art-stroke" />
      <circle r="6" className="art-blink">
        <animateMotion dur="5s" repeatCount="indefinite" path="M70 70 L330 70 L200 200 Z" />
      </circle>
    </>
  )
}

function BotArt({ id }) {
  return (
    <>
      <rect x="150" y="70" width="100" height="84" rx="16" className="art-box" stroke={`url(#g-${id})`} />
      <circle cx="180" cy="108" r="9" className="art-blink" />
      <circle cx="220" cy="108" r="9" className="art-blink" />
      <path d="M182 132h36M200 70V52" className="art-stroke" />
      <circle cx="200" cy="46" r="6" className="art-stroke" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={60 + i * 100} y="190" width="80" height="34" rx="6" className="art-surface" />
          <path d={`M${74 + i * 100} 207l6 6 12-12`} className="art-stroke" />
          <rect x={98 + i * 100} y="203" width="30" height="6" rx="3" className="art-line" />
        </g>
      ))}
      <path d="M100 190v-18h200v18M200 172v-18" className="art-link" />
    </>
  )
}

function ChatArt({ id }) {
  return (
    <>
      <rect x="70" y="50" width="170" height="54" rx="14" className="art-surface" />
      <rect x="88" y="66" width="110" height="7" rx="3.5" className="art-line" />
      <rect x="88" y="82" width="70" height="7" rx="3.5" className="art-line" />
      <rect x="160" y="124" width="170" height="64" rx="14" className="art-box" stroke={`url(#g-${id})`} />
      <rect x="178" y="142" width="130" height="7" rx="3.5" className="art-line art-line--hl" />
      <rect x="178" y="158" width="100" height="7" rx="3.5" className="art-line" />
      <circle cx="132" cy="214" r="4" className="art-blink" />
      <circle cx="148" cy="214" r="4" className="art-blink" style={{ animationDelay: '.3s' }} />
      <circle cx="164" cy="214" r="4" className="art-blink" style={{ animationDelay: '.6s' }} />
      <text x="330" y="214" className="art-label art-label--muted">IA</text>
    </>
  )
}

function PetArt({ id }) {
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={46 + i * 64} y="60" width="52" height="64" rx="8" className={i < 3 ? 'art-box' : 'art-surface'} stroke={i < 3 ? `url(#g-${id})` : undefined} />
          <text x={72 + i * 64} y="98" className="art-label">{String(i + 1).padStart(2, '0')}</text>
        </g>
      ))}
      <ellipse cx="200" cy="186" rx="14" ry="12" className="art-stroke" />
      {[[178, 162], [192, 154], [208, 154], [222, 162]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" className="art-stroke" />
      ))}
      <text x="200" y="232" className="art-label art-label--muted">canis · reservas</text>
    </>
  )
}

function AlertArt({ id }) {
  const bars = [40, 70, 55, 110, 85, 60, 95]
  return (
    <>
      <line x1="50" y1="200" x2="350" y2="200" className="art-axis" />
      {bars.map((h, i) => (
        <rect key={i} x={64 + i * 42} y={200 - h} width="24" height={h} rx="5" className={i === 3 ? 'art-alert' : 'art-bar'} fill={i === 3 ? undefined : `url(#g-${id})`} style={{ animationDelay: `${i * 0.08}s` }} />
      ))}
      <circle cx="202" cy="64" r="14" className="art-alert" />
      <text x="202" y="69" className="art-label art-label--alert">!</text>
      <text x="200" y="230" className="art-label art-label--muted">não conformidades</text>
    </>
  )
}

function LineArt({ id }) {
  return (
    <>
      <rect x="30" y="170" width="340" height="16" rx="8" className="art-surface" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={50 + i * 86} y="140" width="40" height="30" rx="4" className="art-box" stroke={`url(#g-${id})`} />
      ))}
      <path d="M200 50v40" className="art-stroke" />
      <rect x="176" y="34" width="48" height="26" rx="6" className="art-surface" />
      <circle cx="200" cy="47" r="7" className="art-stroke" />
      <path d="M170 96l-20 44M230 96l20 44" className="art-link" />
      <path d="M208 136v-6h6M244 130h6v6M250 172v6h-6M214 178h-6v-6" className="art-corner" />
      <text x="320" y="56" className="art-label art-label--muted">inspeção</text>
    </>
  )
}

const ART = {
  document: DocumentArt,
  portal: PortalArt,
  wave: WaveArt,
  sensor: SensorArt,
  leaf: LeafArt,
  chart: ChartArt,
  tv: TvArt,
  parts: PartsArt,
  bot: BotArt,
  chat: ChatArt,
  pet: PetArt,
  alert: AlertArt,
  line: LineArt,
}

export default function ProjectVisual({ type, id, labels, className = '' }) {
  const Art = ART[type] ?? ChartArt
  return (
    <svg className={`project-visual ${className}`} viewBox="0 0 400 260" role="img" aria-label="Ilustração conceitual do projeto">
      <Defs id={id} />
      <Art id={id} labels={labels} />
    </svg>
  )
}
