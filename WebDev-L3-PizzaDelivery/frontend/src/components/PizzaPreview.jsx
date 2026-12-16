import './PizzaPreview.css'

function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function rng(seed) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function crustColor(name = '') {
  const n = name.toLowerCase()
  if (n.includes('gluten') || n.includes('cauliflower')) return '#dcc9a0'
  if (n.includes('wheat')) return '#b88a4e'
  if (n.includes('focaccia')) return '#e0aa55'
  return '#dba95a'
}

function sauceColor(name = '') {
  const n = name.toLowerCase()
  if (n.includes('pesto')) return '#6a8f3a'
  if (n.includes('garlic')) return '#efe2c4'
  if (n.includes('arrabbiata')) return '#a5301c'
  if (n.includes('bbq') || n.includes('espresso')) return '#6e3f22'
  return '#c23b22'
}

function cheeseColor(name = '') {
  const n = name.toLowerCase()
  if (n.includes('burrata')) return '#fbf5e6'
  if (n.includes('provolone') || n.includes('fontina')) return '#f0d79a'
  if (n.includes('cashew')) return '#f3ead3'
  return '#f6e7bf'
}

function veggieKind(name = '') {
  const n = name.toLowerCase()
  if (n.includes('pepper') && !n.includes('jalape')) return 'pepper'
  if (n.includes('olive')) return 'olive'
  if (n.includes('mushroom') || n.includes('cremini')) return 'mushroom'
  if (n.includes('onion')) return 'onion'
  if (n.includes('tomato')) return 'tomato'
  if (n.includes('spinach') || n.includes('basil')) return 'leaf'
  if (n.includes('jalape') || n.includes('corn')) return 'jalapeno'
  return 'other'
}

const cheeseBlobs = (() => {
  const r = rng(11)
  return Array.from({ length: 30 }, () => {
    const ang = r() * Math.PI * 2
    const rad = 90 * Math.sqrt(r())
    return {
      cx: 150 + rad * Math.cos(ang),
      cy: 150 + rad * Math.sin(ang),
      rx: 15 + r() * 12,
      ry: 11 + r() * 10,
      rot: r() * 180,
      brown: r() < 0.35,
    }
  })
})()

const charSpots = (() => {
  const r = rng(5)
  return Array.from({ length: 48 }, () => {
    const ang = r() * Math.PI * 2
    const rad = 112 + r() * 15
    return {
      cx: 150 + rad * Math.cos(ang),
      cy: 150 + rad * Math.sin(ang),
      rr: 1.3 + r() * 3.2,
      rot: r() * 180,
    }
  })
})()

function piecesFor(item) {
  const kind = veggieKind(item.name)
  const count = kind === 'jalapeno' ? 12 : kind === 'olive' ? 9 : 8
  const r = rng(hash(String(item._id || item.name)))
  return Array.from({ length: count }, (_, k) => {
    const ang = r() * Math.PI * 2
    const rad = 86 * Math.sqrt(r())
    return {
      kind,
      k,
      x: 150 + rad * Math.cos(ang),
      y: 150 + rad * Math.sin(ang),
      rot: r() * 360,
      s: 0.85 + r() * 0.35,
    }
  })
}

function Shape({ kind, k }) {
  if (kind === 'pepper') {
    const color = k % 2 === 0 ? '#cf3a1e' : '#eeb023'
    return (
      <g>
        <rect x="-13" y="-4.5" width="26" height="9" rx="4.5" fill={color} />
        <rect x="-11" y="-3" width="20" height="2.4" rx="1.2" fill="#fff" opacity="0.35" />
        <circle cx="4" cy="1.2" r="1.3" fill="#2a1408" opacity="0.7" />
      </g>
    )
  }
  if (kind === 'olive') {
    return (
      <g>
        <circle r="6.5" fill="#26192b" />
        <circle r="2.6" fill="#d9c7a0" />
        <circle cx="-2.6" cy="-2.8" r="1.5" fill="#6a5470" opacity="0.8" />
      </g>
    )
  }
  if (kind === 'mushroom') {
    return (
      <g>
        <path
          d="M-10,-3 Q0,-13 10,-3 L4.5,-3 L4.5,7 L-4.5,7 L-4.5,-3 Z"
          fill="#cfae86"
          stroke="#8d6a44"
          strokeWidth="0.8"
        />
        <path d="M-6,-4 Q0,-9 6,-4" stroke="#efd9b8" strokeWidth="1.2" fill="none" />
      </g>
    )
  }
  if (kind === 'onion') {
    return (
      <g>
        <path d="M-12,4 Q0,-10 12,4" stroke="#b0508a" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M-10,5 Q0,-6 10,5" stroke="#e9b5d0" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.8" />
      </g>
    )
  }
  if (kind === 'tomato') {
    return (
      <g>
        <circle r="8" fill="#d52b1b" />
        <circle cx="-2.5" cy="-2.5" r="3" fill="#ff7a62" opacity="0.6" />
        <circle cx="3" cy="3" r="2" fill="#7a1109" opacity="0.45" />
      </g>
    )
  }
  if (kind === 'leaf') {
    return (
      <g>
        <path
          d="M0,-10 Q9,-3 0,10 Q-9,-3 0,-10Z"
          fill={k % 2 === 0 ? '#2f7a2f' : '#3f9140'}
        />
        <path d="M0,-8 L0,8" stroke="#8fcf7a" strokeWidth="1" />
      </g>
    )
  }
  if (kind === 'jalapeno') {
    return k % 2 === 0 ? (
      <g>
        <circle r="6" fill="#d3e07a" stroke="#6fa83a" strokeWidth="2.4" />
        <circle r="1.8" fill="#f1f5c0" />
      </g>
    ) : (
      <g>
        <circle r="3.2" fill="#f3c21b" />
        <circle cx="-0.8" cy="-0.8" r="1" fill="#fff3a0" opacity="0.8" />
      </g>
    )
  }
  return <circle r="5" fill="#4a8f3c" />
}

function PizzaPreview({ base, sauce, cheese, veggies = [] }) {
  const crust = base ? crustColor(base.name) : '#e6dccb'
  const sauceFill = sauce ? sauceColor(sauce.name) : '#f0dfb8'
  const cheeseFill = cheese ? cheeseColor(cheese.name) : null
  const pieces = veggies.flatMap((item) => piecesFor(item))

  return (
    <div className="pizza-preview">
      <svg viewBox="0 0 300 300" role="img" aria-label="Your pizza">
        <defs>
          <filter id="rough" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="3" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="soft" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="8" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="pieceShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.8" dy="1.2" stdDeviation="1" floodColor="#000" floodOpacity="0.35" />
          </filter>
          <radialGradient id="crustShade" cx="50%" cy="50%" r="50%">
            <stop offset="78%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#5a2d0c" stopOpacity="0.45" />
          </radialGradient>
          <radialGradient id="sauceShade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.12" />
            <stop offset="70%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.28" />
          </radialGradient>
        </defs>

        <circle cx="150" cy="150" r="148" fill="#2c2c2f" />

        <g filter="url(#rough)">
          <circle cx="150" cy="150" r="130" fill={crust} />
          <circle cx="150" cy="150" r="130" fill="url(#crustShade)" />
          <circle cx="150" cy="150" r="120" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="10" />
          {base &&
            charSpots.map((s, i) => (
              <ellipse
                key={i}
                cx={s.cx}
                cy={s.cy}
                rx={s.rr * 1.4}
                ry={s.rr}
                transform={`rotate(${s.rot} ${s.cx} ${s.cy})`}
                fill="#3b1c08"
                opacity="0.55"
              />
            ))}
        </g>

        <g filter="url(#soft)">
          <circle cx="150" cy="150" r="108" fill={sauceFill} />
          <circle cx="150" cy="150" r="108" fill="url(#sauceShade)" />
        </g>

        {cheeseFill && (
          <g filter="url(#soft)">
            {cheeseBlobs.map((b, i) => (
              <g key={i} transform={`rotate(${b.rot} ${b.cx} ${b.cy})`}>
                <ellipse
                  cx={b.cx}
                  cy={b.cy}
                  rx={b.rx}
                  ry={b.ry}
                  fill={cheeseFill}
                  stroke="#b98a3e"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
                <ellipse
                  cx={b.cx - b.rx * 0.25}
                  cy={b.cy - b.ry * 0.3}
                  rx={b.rx * 0.5}
                  ry={b.ry * 0.4}
                  fill="#fffaf0"
                  opacity="0.55"
                />
                {b.brown && (
                  <ellipse
                    cx={b.cx + b.rx * 0.3}
                    cy={b.cy + b.ry * 0.2}
                    rx={b.rx * 0.3}
                    ry={b.ry * 0.25}
                    fill="#d9993f"
                    opacity="0.55"
                  />
                )}
              </g>
            ))}
          </g>
        )}

        <g filter="url(#pieceShadow)">
          {pieces.map((p, i) => (
            <g
              key={i}
              transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(${p.s})`}
            >
              <Shape kind={p.kind} k={p.k} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}

export default PizzaPreview