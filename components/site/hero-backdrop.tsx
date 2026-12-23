const node = (x: number, y: number, v: string) => (
  <g key={`${x}-${y}`}>
    <circle cx={x} cy={y} r="26" fill="var(--card)" />
    <text x={x} y={y + 6} textAnchor="middle" stroke="none" fill="currentColor">{v}</text>
  </g>
)

const SCENES = [
  // binary search tree
  <>
    <path d="M400 80L260 180M400 80L540 180M260 180L190 290M260 180L330 290M540 180L610 290" />
    {[[400, 80, '8'], [260, 180, '3'], [540, 180, '10'], [190, 290, '1'], [330, 290, '6'], [610, 290, '14']].map(([x, y, v]) => node(+x, +y, `${v}`))}
  </>,
  // graph
  <>
    <path d="M160 200L320 90L500 130L640 260L440 310L160 200M320 90L440 310M500 130L440 310" />
    {[[160, 200], [320, 90], [500, 130], [640, 260], [440, 310]].map(([x, y], i) => node(x, y, 'ABCDE'[i]))}
  </>,
  // array with two pointers
  <>
    {[2, 5, 8, 12, 16, 23, 38].map((v, i) => (
      <g key={v}>
        <rect x={120 + i * 80} y="160" width="80" height="80" />
        <text x={160 + i * 80} y="207" textAnchor="middle" stroke="none" fill="currentColor">{v}</text>
      </g>
    ))}
    <path d="M160 310V260M640 310V260" />
  </>,
]

// Cycles the code sample and the diagrams inside one card.
export function HeroShowcase({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid">
      <div className="hero-scene min-w-0 [grid-area:1/1]">{children}</div>
      {SCENES.map((scene, i) => (
        <svg key={i} aria-hidden="true" viewBox="80 40 640 320" className="hero-scene size-full min-h-0 font-mono text-2xl text-python [grid-area:1/1]" style={{ animationDelay: `${(i + 1) * 5}s` }} fill="none" stroke="currentColor" strokeWidth="3">
          {scene}
        </svg>
      ))}
    </div>
  )
}
