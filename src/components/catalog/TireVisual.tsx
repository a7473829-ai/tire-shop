interface TireVisualProps {
  season: string
  size?: number
  className?: string
}

const seasonAccents: Record<string, { rim: string; inner: string; outer: string }> = {
  summer: { rim: '#f4511e', inner: '#1a0a05', outer: '#2a1208' },
  winter: { rim: '#3b82f6', inner: '#05080f', outer: '#0d1528' },
  'all-season': { rim: '#22c55e', inner: '#051208', outer: '#0d2010' },
}

export default function TireVisual({ season, size = 96, className = '' }: TireVisualProps) {
  const colors = seasonAccents[season] || seasonAccents['summer']
  const s = size
  const cx = s / 2
  const cy = s / 2
  const outerR = s * 0.46
  const tireW = s * 0.12
  const rimR = outerR - tireW
  const hubR = rimR * 0.3

  // Tread blocks around the outer edge
  const treadCount = 24
  const treadAngle = (Math.PI * 2) / treadCount

  return (
    <svg
      width={s}
      height={s}
      viewBox={`0 0 ${s} ${s}`}
      className={`drop-shadow-xl ${className}`}
      style={{ filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.6))' }}
    >
      <defs>
        <radialGradient id={`rim-grad-${season}`} cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#4a4a56" />
          <stop offset="60%" stopColor="#2a2a30" />
          <stop offset="100%" stopColor="#111115" />
        </radialGradient>
        <radialGradient id={`tire-grad-${season}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#333338" />
          <stop offset="100%" stopColor="#111113" />
        </radialGradient>
      </defs>

      {/* Outer tire */}
      <circle cx={cx} cy={cy} r={outerR} fill={`url(#tire-grad-${season})`} />

      {/* Tread pattern */}
      {Array.from({ length: treadCount }).map((_, i) => {
        const angle = i * treadAngle - Math.PI / 2
        const x1 = cx + (outerR - 2) * Math.cos(angle)
        const y1 = cy + (outerR - 2) * Math.sin(angle)
        const x2 = cx + (outerR - tireW + 4) * Math.cos(angle)
        const y2 = cy + (outerR - tireW + 4) * Math.sin(angle)
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="2.5"
          />
        )
      })}

      {/* Tire sidewall highlight */}
      <circle
        cx={cx}
        cy={cy}
        r={outerR - 1}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
      />
      <circle
        cx={cx}
        cy={cy}
        r={outerR - tireW + 1}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth="1"
      />

      {/* Rim base */}
      <circle cx={cx} cy={cy} r={rimR} fill={`url(#rim-grad-${season})`} />

      {/* Rim accent ring */}
      <circle
        cx={cx}
        cy={cy}
        r={rimR - 2}
        fill="none"
        stroke={colors.rim}
        strokeWidth="1.5"
        strokeOpacity="0.5"
      />

      {/* Spoke arms (5 spokes) */}
      {Array.from({ length: 5 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 5 - Math.PI / 2
        const nextAngle = ((i + 0.4) * Math.PI * 2) / 5 - Math.PI / 2
        const r1 = hubR + 4
        const r2 = rimR - 5
        return (
          <path
            key={i}
            d={`
              M ${cx + r1 * Math.cos(angle)} ${cy + r1 * Math.sin(angle)}
              L ${cx + r2 * Math.cos(angle)} ${cy + r2 * Math.sin(angle)}
              A ${r2} ${r2} 0 0 1 ${cx + r2 * Math.cos(nextAngle)} ${cy + r2 * Math.sin(nextAngle)}
              L ${cx + r1 * Math.cos(nextAngle)} ${cy + r1 * Math.sin(nextAngle)}
              A ${r1} ${r1} 0 0 0 ${cx + r1 * Math.cos(angle)} ${cy + r1 * Math.sin(angle)}
            `}
            fill={colors.rim}
            fillOpacity="0.15"
            stroke={colors.rim}
            strokeWidth="0.5"
            strokeOpacity="0.3"
          />
        )
      })}

      {/* Hub cap */}
      <circle cx={cx} cy={cy} r={hubR} fill="#1a1a1e" />
      <circle cx={cx} cy={cy} r={hubR - 2} fill={colors.rim} fillOpacity="0.15" />
      <circle cx={cx} cy={cy} r={4} fill={colors.rim} />

      {/* Highlight gloss */}
      <ellipse
        cx={cx - outerR * 0.2}
        cy={cy - outerR * 0.3}
        rx={outerR * 0.25}
        ry={outerR * 0.1}
        fill="rgba(255,255,255,0.04)"
        transform={`rotate(-30, ${cx}, ${cy})`}
      />
    </svg>
  )
}
