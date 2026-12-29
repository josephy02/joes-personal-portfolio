import type { CSSProperties, ReactNode } from "react"

// Animated covers, one per work or project slug. Drawn on a 1200x600 canvas that is
// cropped to fit, so anything important stays between x=220 and x=980.

const CX = 600
const CY = 300

const round = (n: number) => Math.round(n * 10) / 10

// Repeatable "random" number in [0, 1), so covers look the same on every build.
function noise(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function timing(duration: number, delay: number): CSSProperties {
  return { animationDuration: `${round(duration)}s`, animationDelay: `${round(delay)}s` }
}

// T-Mobile: a voice, mid-sentence.
function Voice() {
  const count = 45
  return (
    <g fill="#fff">
      {Array.from({ length: count }, (_, i) => {
        const t = (i - (count - 1) / 2) / (count / 2)
        const height = round(24 + 330 * Math.exp(-3.2 * t * t) * (0.45 + 0.55 * noise(i)))
        return (
          <rect
            key={i}
            className="cover-voice"
            style={timing(1.8 + noise(i + 50) * 1.6, -noise(i + 90) * 3)}
            x={round(CX + (i - (count - 1) / 2) * 17 - 4.5)}
            y={round(CY - height / 2)}
            width={9}
            height={height}
            rx={4.5}
            opacity={round(1 - Math.abs(t) * 0.55)}
          />
        )
      })}
    </g>
  )
}

// SK hynix: blocks of memory filling and draining.
function Memory() {
  const size = 8
  const w = 42
  const h = 21
  const depth = 90
  const cells = Array.from({ length: size * size }, (_, i) => ({ row: Math.floor(i / size), col: i % size }))
  return (
    <g>
      {cells.map(({ row, col }) => {
        const x = CX + (col - row) * w
        const y = 130 + (col + row) * h
        const hot = noise(row * size + col + 7) > 0.84
        return (
          <g key={`${row}-${col}`} className="cover-block" style={timing(5, -(row + col) * 0.35)}>
            <polygon points={`${x - w},${y} ${x},${y + h} ${x},${y + h + depth} ${x - w},${y + depth}`} fill="#A3431B" />
            <polygon points={`${x + w},${y} ${x},${y + h} ${x},${y + h + depth} ${x + w},${y + depth}`} fill="#6E2A12" />
            <polygon
              points={`${x},${y - h} ${x + w},${y} ${x},${y + h} ${x - w},${y}`}
              fill={hot ? "#FFF3DC" : "#F0A25C"}
              stroke="#6E2A12"
              strokeWidth={1}
            />
          </g>
        )
      })}
    </g>
  )
}

// Startup: a video on a plate, with the ingredients circling it.
function Plate() {
  const garnish = Array.from({ length: 12 }, (_, i) => i)
  const colors = ["#F4C95D", "#E4572E", "#DDEBC8"]
  return (
    <g>
      <circle cx={CX} cy={CY + 14} r={236} fill="#0F2B27" opacity={0.25} />
      <circle cx={CX} cy={CY} r={232} fill="#F7F4EA" />
      <circle cx={CX} cy={CY} r={150} fill="#ECE7D6" />
      <circle cx={CX} cy={CY} r={150} fill="none" stroke="#D8D1BA" strokeWidth={2} />
      <g className="cover-spin">
        {garnish.map((i) => {
          const color = colors[i % 3]
          return (
            <g key={i} transform={`rotate(${i * 30} ${CX} ${CY}) translate(${CX} ${CY - 191})`}>
              {i % 3 === 0 && <circle r={15} fill={color} />}
              {i % 3 === 1 && <path d="M-19 8a19 19 0 0 1 38 0z" fill={color} />}
              {i % 3 === 2 && <path d="M-22 0Q0-20 22 0Q0 20-22 0z" fill="#4E8D7D" />}
            </g>
          )
        })}
      </g>
      <path
        className="cover-pulse"
        d={`M${CX - 34} ${CY - 56}L${CX + 62} ${CY}L${CX - 34} ${CY + 56}z`}
        fill="#24504A"
        stroke="#24504A"
        strokeWidth={18}
        strokeLinejoin="round"
      />
    </g>
  )
}

type Point = [number, number]

// The part of a polygon closer to `a` than to `b`.
function clip(polygon: Point[], a: Point, b: Point): Point[] {
  const nx = b[0] - a[0]
  const ny = b[1] - a[1]
  const mid = (nx * (a[0] + b[0]) + ny * (a[1] + b[1])) / 2
  const side = (p: Point) => nx * p[0] + ny * p[1] - mid
  return polygon.flatMap((p, i) => {
    const q = polygon[(i + 1) % polygon.length]
    const sp = side(p)
    const sq = side(q)
    const kept: Point[] = sp <= 0 ? [p] : []
    if (sp <= 0 !== sq <= 0) {
      const t = sp / (sp - sq)
      kept.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])])
    }
    return kept
  })
}

const grains = (() => {
  const step = 100
  const seeds: Point[] = []
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 13; col++) {
      const n = row * 13 + col
      seeds.push([(col + noise(n) * 0.95) * step - 40, (row + noise(n + 200) * 0.95) * step - 40])
    }
  }
  const frame: Point[] = [[-60, -60], [1260, -60], [1260, 660], [-60, 660]]
  return seeds.map((a) =>
    seeds
      .reduce((polygon, b) => (a === b ? polygon : clip(polygon, a, b)), frame)
      .map(([x, y]) => `${round(x)},${round(y)}`)
      .join(" "),
  )
})()

// University of Washington: metal grains being picked out one by one.
function Grains() {
  const base = ["#5A4A9C", "#6B5AB3", "#4A3B87", "#7D6CC6"]
  const label = ["#F2B8D8", "#FFD98A", "#A8E6D4", "#D9CCFF"]
  return (
    <g stroke="#1E1645" strokeWidth={3} strokeLinejoin="round">
      {grains.map((points, i) => (
        <g key={i}>
          <polygon points={points} fill={base[Math.floor(noise(i + 400) * 4)]} />
          <polygon
            className="cover-label"
            style={timing(9, -noise(i + 600) * 9)}
            points={points}
            fill={label[Math.floor(noise(i + 800) * 4)]}
          />
        </g>
      ))}
    </g>
  )
}

// Vetted: many sources, and only the traceable ones reach the memo.
function Sources() {
  const nodes = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2 + 0.15
    const reach = 0.86 + noise(i + 30) * 0.28
    return {
      x: round(CX + Math.cos(angle) * 350 * reach),
      y: round(CY + Math.sin(angle) * 235 * reach),
      cited: i % 3 !== 1,
    }
  })
  return (
    <g>
      {nodes.map((n, i) =>
        n.cited ? (
          <g key={i}>
            <line
              className="cover-trace"
              style={timing(2.4, -noise(i) * 2)}
              x1={n.x}
              y1={n.y}
              x2={CX}
              y2={CY}
              stroke="#CFCDFF"
              strokeWidth={2}
              strokeDasharray="5 9"
            />
            <circle cx={n.x} cy={n.y} r={13} fill="#fff" />
            <path d={`M${n.x - 5} ${n.y}l4 4l7-8`} fill="none" stroke="#4644B8" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : (
          <circle key={i} cx={n.x} cy={n.y} r={9} fill="none" stroke="#fff" strokeWidth={2} opacity={0.35} />
        ),
      )}
      <rect x={CX - 100} y={CY - 124} width={200} height={260} rx={10} fill="#17154F" opacity={0.3} />
      <rect x={CX - 100} y={CY - 134} width={200} height={260} rx={10} fill="#FBFAFF" />
      <rect x={CX - 72} y={CY - 104} width={92} height={13} rx={6.5} fill="#2C2A78" />
      {[142, 128, 144, 104, 136, 84].map((width, i) => (
        <g key={i}>
          <rect x={CX - 72} y={CY - 66 + i * 28} width={width} height={8} rx={4} fill="#D9D7F2" />
          <rect
            className="cover-write"
            style={timing(7, i * 0.45)}
            x={CX - 72}
            y={CY - 66 + i * 28}
            width={width}
            height={8}
            rx={4}
            fill="#6462D6"
          />
        </g>
      ))}
    </g>
  )
}

const covers: Record<string, { background: string; art: ReactNode }> = {
  "t-mobile": {
    background:
      "radial-gradient(60% 90% at 15% 10%, #FF9CCB 0%, transparent 70%), radial-gradient(60% 90% at 90% 95%, #4B0B3A 0%, transparent 75%), #D81B72",
    art: <Voice />,
  },
  "sk-hynix": {
    background:
      "radial-gradient(60% 90% at 85% 5%, #B49AE0 0%, transparent 70%), radial-gradient(70% 90% at 5% 100%, #E8763A 0%, transparent 75%), #F3C08C",
    art: <Memory />,
  },
  "stealth-startup": {
    background:
      "radial-gradient(60% 90% at 10% 5%, #CFE3B4 0%, transparent 70%), radial-gradient(70% 90% at 95% 100%, #17423C 0%, transparent 75%), #5A9A89",
    art: <Plate />,
  },
  "university-of-washington": { background: "#1E1645", art: <Grains /> },
  vetted: {
    background:
      "radial-gradient(60% 90% at 12% 5%, #B9B7FF 0%, transparent 70%), radial-gradient(70% 90% at 95% 100%, #1C1A5E 0%, transparent 75%), #5452CC",
    art: <Sources />,
  },
}

export function CoverArt({ slug, className = "" }: { slug: string; className?: string }) {
  const cover = covers[slug]
  return (
    <div className={`relative overflow-hidden rounded-[3px] bg-soft ${className}`} style={{ background: cover?.background }} aria-hidden>
      {cover && (
        <>
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            {cover.art}
          </svg>
          <div className="cover-grain absolute inset-0" />
        </>
      )}
    </div>
  )
}
