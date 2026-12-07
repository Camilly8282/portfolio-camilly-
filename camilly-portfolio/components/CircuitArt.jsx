/** Desenho de circuito (trilhas e pads) gerado de forma determinística, para a revelação com o mouse. */
function traces() {
  let s = 11
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
  const paths = [], pads = []
  for (let i = 0; i < 26; i++) {
    let x = r() * 1600, y = r() * 900
    let d = `M${x.toFixed(0)} ${y.toFixed(0)}`
    for (let k = 0; k < 5; k++) {
      const horiz = k % 2 === 0
      const len = 60 + r() * 260
      if (horiz) x += r() < 0.5 ? -len : len
      else y += r() < 0.5 ? -len : len
      d += ` L${x.toFixed(0)} ${y.toFixed(0)}`
    }
    paths.push(d)
    pads.push([x, y])
  }
  return { paths, pads }
}
const { paths, pads } = traces()

export default function CircuitArt({ opacity = 1, glow = false }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full" style={{ opacity }} aria-hidden="true">
      {glow && (
        <defs>
          <filter id="glow"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
      )}
      <g fill="none" stroke="#d9b48c" strokeWidth={glow ? 3.5 : 2.5} strokeLinecap="round" strokeLinejoin="round" filter={glow ? 'url(#glow)' : undefined}>
        {paths.map((d, i) => <path key={i} d={d} />)}
      </g>
      <g fill="#d9b48c">
        {pads.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" />)}
      </g>
    </svg>
  )
}
