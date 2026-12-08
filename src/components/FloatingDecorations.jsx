import { memo, useMemo } from 'react';
import { Music, Music2, Music3, Music4 } from 'lucide-react';

/** Small deterministic PRNG so decorations never jump between renders. */
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PETAL_COLORS = ['#f5b3c7', '#fbd0dc', '#c4e1f3', '#ffe8ee', '#9fcbe8'];
const NOTE_COLORS = ['#a855f7', '#38bdf8', '#ec4899', '#c084fc'];
const NOTE_ICONS = [Music, Music2, Music3, Music4];

const DEFAULT_COUNT = { petals: 9, notes: 8, gold: 14 };

/**
 * Lightweight CSS-animated particles that fall (petals) or rise (notes, gold).
 * They live in a viewport-height sticky layer, so they stay in view while the
 * guest scrolls through a tall section, and never cause horizontal overflow.
 */
function FloatingDecorations({ variant = 'petals', count, seed = 7 }) {
  const n = count ?? DEFAULT_COUNT[variant] ?? 8;

  const items = useMemo(() => {
    const rnd = mulberry32(seed * 101 + variant.length);
    return Array.from({ length: n }).map((_, i) => ({
      id: i,
      left: 4 + rnd() * 90,
      size: variant === 'gold' ? 3 + rnd() * 4 : variant === 'notes' ? 16 + rnd() * 14 : 10 + rnd() * 10,
      dur: variant === 'gold' ? 12 + rnd() * 10 : 14 + rnd() * 12,
      delay: -rnd() * 20,
      drift: (rnd() - 0.5) * 120,
      rot: (rnd() > 0.5 ? 1 : -1) * (180 + rnd() * 300),
      color: variant === 'notes' ? NOTE_COLORS[i % NOTE_COLORS.length] : PETAL_COLORS[i % PETAL_COLORS.length],
      Icon: NOTE_ICONS[i % NOTE_ICONS.length],
    }));
  }, [n, seed, variant]);

  const animName = variant === 'petals' ? 'fx-fall' : 'fx-rise';

  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {items.map((it) => {
          const style = {
            left: `${it.left}%`,
            top: 0,
            '--drift': `${it.drift}px`,
            '--rot': `${it.rot}deg`,
            animation: `${animName} ${it.dur}s linear ${it.delay}s infinite`,
            willChange: 'transform, opacity',
          };
          if (variant === 'petals') {
            return (
              <span
                key={it.id}
                className="absolute block opacity-0"
                style={{
                  ...style,
                  width: it.size,
                  height: it.size * 1.3,
                  background: `linear-gradient(135deg, ${it.color}, #fff6f8)`,
                  borderRadius: '150% 0 150% 0',
                  boxShadow: '0 0 6px rgba(245,179,199,0.35)',
                }}
              />
            );
          }
          if (variant === 'notes') {
            const { Icon } = it;
            return (
              <span key={it.id} className="absolute block opacity-0" style={style}>
                <Icon size={it.size} color={it.color} style={{ filter: `drop-shadow(0 0 6px ${it.color})` }} />
              </span>
            );
          }
          return (
            <span
              key={it.id}
              className="absolute block rounded-full opacity-0"
              style={{
                ...style,
                width: it.size,
                height: it.size,
                background: 'radial-gradient(circle, #fff3c4 0%, #e3b957 55%, rgba(227,185,87,0) 100%)',
                boxShadow: '0 0 10px 2px rgba(241,217,160,0.65)',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export default memo(FloatingDecorations);
