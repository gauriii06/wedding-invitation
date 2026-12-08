import { motion } from 'framer-motion';

/** Six-petal flower. Colours are props so one drawing serves every theme. */
export function Flower({ className = '', petal = '#f5b3c7', petalAlt = '#fbd0dc', center = '#c9a24b', stroke = 'rgba(201,162,75,0.55)', style }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} style={style} aria-hidden="true" focusable="false">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse
          key={i}
          cx="0"
          cy="-22"
          rx="11.5"
          ry="22"
          fill={i % 2 ? petalAlt : petal}
          stroke={stroke}
          strokeWidth="0.8"
          transform={`rotate(${i * 60})`}
        />
      ))}
      <circle r="7" fill={center} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle key={i} cx={Math.cos((i * Math.PI) / 4) * 3.6} cy={Math.sin((i * Math.PI) / 4) * 3.6} r="0.9" fill="#fff6d8" />
      ))}
    </svg>
  );
}

/** A curving stem with leaves and tiny buds. */
export function Sprig({ className = '', leaf = '#b7d3c0', bud = '#f5b3c7', stem = '#9bb8a5', style }) {
  const leaves = [
    { x: 58, y: 150, r: -35 },
    { x: 62, y: 120, r: 40 },
    { x: 56, y: 92, r: -40 },
    { x: 66, y: 66, r: 38 },
    { x: 60, y: 40, r: -30 },
  ];
  return (
    <svg viewBox="0 0 120 200" className={className} style={style} aria-hidden="true" focusable="false">
      <path d="M60 196 C52 150 72 110 60 70 C54 50 62 30 60 14" fill="none" stroke={stem} strokeWidth="2.2" strokeLinecap="round" />
      {leaves.map((l, i) => (
        <ellipse key={i} cx={l.x + (l.r > 0 ? 14 : -14)} cy={l.y} rx="14" ry="5.5" fill={leaf} opacity="0.9" transform={`rotate(${l.r} ${l.x} ${l.y})`} />
      ))}
      <circle cx="60" cy="12" r="5" fill={bud} />
      <circle cx="73" cy="52" r="3.5" fill={bud} opacity="0.85" />
      <circle cx="47" cy="100" r="3.5" fill={bud} opacity="0.85" />
    </svg>
  );
}

/** Two interlocking rings with a gem; strokes draw themselves when scrolled into view. */
export function RingMotif({ className = '', stroke = '#c9a24b', gem = '#bfe3f7' }) {
  const draw = {
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.6 },
  };
  return (
    <svg viewBox="0 0 140 90" className={className} aria-hidden="true" focusable="false">
      <motion.circle cx="54" cy="52" r="26" fill="none" stroke={stroke} strokeWidth="4" {...draw} transition={{ duration: 1.6, ease: 'easeInOut' }} />
      <motion.circle cx="86" cy="52" r="26" fill="none" stroke={stroke} strokeWidth="4" {...draw} transition={{ duration: 1.6, delay: 0.3, ease: 'easeInOut' }} />
      <motion.g
        initial={{ opacity: 0, y: 6, scale: 0.6 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.5, duration: 0.6 }}
        style={{ transformOrigin: '86px 18px' }}
      >
        <polygon points="86,8 94,18 86,28 78,18" fill={gem} stroke={stroke} strokeWidth="1.5" />
        <polygon points="86,8 94,18 86,18 " fill="#fff" opacity="0.7" />
      </motion.g>
    </svg>
  );
}

/** Small flickering diya. */
export function Diya({ className = '', flame = true }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="diya-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1d9a0" />
          <stop offset="0.55" stopColor="#c9a24b" />
          <stop offset="1" stopColor="#8a6420" />
        </linearGradient>
        <radialGradient id="diya-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
      </defs>
      {flame && <circle cx="40" cy="30" r="26" fill="url(#diya-glow)" />}
      <path d="M8 46 Q40 78 72 46 Q40 54 8 46Z" fill="url(#diya-gold)" />
      <ellipse cx="40" cy="46" rx="32" ry="4.5" fill="#e9c872" />
      {flame && (
        <g className="animate-flicker" style={{ transformOrigin: '40px 44px' }}>
          <path d="M40 18 C48 28 49 36 40 44 C31 36 32 28 40 18Z" fill="#ffb347" />
          <path d="M40 27 C44 32 44 37 40 42 C36 37 36 32 40 27Z" fill="#fff1c1" />
        </g>
      )}
    </svg>
  );
}

/** Concentric mandala used as a slow rotating backdrop. */
export function Mandala({ className = '', stroke = 'rgba(201,162,75,0.35)', style }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden="true" focusable="false" fill="none" stroke={stroke} strokeWidth="0.8">
      <circle r="96" />
      <circle r="88" strokeDasharray="2 4" />
      <circle r="62" />
      <circle r="30" />
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={`o${i}`} d="M0 -62 C 9 -76 9 -88 0 -96 C -9 -88 -9 -76 0 -62Z" transform={`rotate(${i * 22.5})`} />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={`i${i}`} d="M0 -30 C 8 -42 8 -54 0 -62 C -8 -54 -8 -42 0 -30Z" transform={`rotate(${i * 45 + 22.5})`} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={`d${i}`} cx="0" cy="-74" r="1.6" fill={stroke} transform={`rotate(${i * 30})`} />
      ))}
    </svg>
  );
}

/** Corner flourish for royal frames. Rotate with CSS for other corners. */
export function CornerOrnament({ className = '', stroke = '#c9a24b' }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true" focusable="false" fill="none" stroke={stroke} strokeWidth="1.2" strokeLinecap="round">
      <path d="M2 58 V16 Q2 2 16 2 H58" />
      <path d="M9 58 V20 Q9 9 20 9 H58" opacity="0.6" />
      <path d="M16 16 Q26 16 26 26 Q26 34 18 34" />
      <circle cx="16" cy="16" r="2.2" fill={stroke} />
      <circle cx="30" cy="9" r="1.2" fill={stroke} />
      <circle cx="9" cy="30" r="1.2" fill={stroke} />
    </svg>
  );
}

/** A horizontal ornamental divider (gold line, diamond, line). */
export function Divider({ className = '', color = '#c9a24b' }) {
  return (
    <svg viewBox="0 0 200 14" className={className} aria-hidden="true" focusable="false" fill="none" stroke={color} strokeWidth="1">
      <path d="M4 7 H84" />
      <path d="M116 7 H196" />
      <path d="M100 1 L107 7 L100 13 L93 7Z" fill={color} />
      <circle cx="88" cy="7" r="1.6" fill={color} />
      <circle cx="112" cy="7" r="1.6" fill={color} />
    </svg>
  );
}

/** Animated equaliser bars. */
export function Equalizer({ bars = 12, className = '', colors = ['#a855f7', '#38bdf8', '#ec4899'] }) {
  return (
    <div className={`flex items-end gap-[3px] ${className}`} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="block w-[5px] origin-bottom rounded-full animate-eq"
          style={{
            height: '100%',
            background: colors[i % colors.length],
            boxShadow: `0 0 10px ${colors[i % colors.length]}`,
            animationDelay: `${(i * 0.13) % 1.1}s`,
            animationDuration: `${0.8 + ((i * 37) % 7) * 0.12}s`,
          }}
        />
      ))}
    </div>
  );
}
