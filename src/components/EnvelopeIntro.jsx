import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { Flower, Sprig } from './Ornaments';
import FloatingDecorations from './FloatingDecorations';

const EDGE = 'rgba(176,138,56,0.85)';

/** One flat-coloured triangle/polygon, drawn as SVG so the gold hairline is crisp at any size. */
function Poly({ points, fill, className = '' }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute inset-0 h-full w-full overflow-visible ${className}`} aria-hidden="true" focusable="false">
      <polygon points={points} fill={fill} stroke={EDGE} strokeWidth="1" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Animated envelope.
 *   closed -> flap (flap lifts, seal fades) -> rise (card slides out)
 *          -> reveal (envelope falls away, card centres) -> onDone
 *
 * `onOpen` is called synchronously inside the tap handler so the parent can
 * unlock audio within the user gesture.
 */
export default function EnvelopeIntro({ couples, onOpen, onDone }) {
  const reduce = useReducedMotion();
  const k = reduce ? 0.05 : 1; // time scale
  const [stage, setStage] = useState('closed');
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleOpen = () => {
    if (stage !== 'closed') return;
    onOpen?.(); // <- audio unlock happens here, inside the gesture
    setStage('flap');
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms * k));
    at(600, () => setStage('rise'));
    at(1550, () => setStage('reveal'));
    at(3000, () => onDone?.());
  };

  const opened = stage !== 'closed';
  const ease = [0.22, 1, 0.36, 1];

  const flapVariants = {
    closed: { rotateX: 0, zIndex: 30, opacity: 1, y: 0 },
    flap: { rotateX: -180, zIndex: 5, opacity: 1, y: 0, transition: { duration: 0.75 * k, ease: [0.45, 0, 0.2, 1], zIndex: { delay: 0.34 * k, duration: 0 } } },
    rise: { rotateX: -180, zIndex: 5, opacity: 1, y: 0 },
    reveal: { rotateX: -180, zIndex: 5, opacity: 0, y: 60, transition: { duration: 0.7 * k } },
  };
  const fadeAway = {
    closed: { opacity: 1, y: 0 },
    flap: { opacity: 1, y: 0 },
    rise: { opacity: 1, y: 0 },
    reveal: { opacity: 0, y: 60, transition: { duration: 0.7 * k } },
  };
  const cardVariants = {
    closed: { y: '0%', scale: 1, zIndex: 10 },
    flap: { y: '0%', scale: 1, zIndex: 10 },
    rise: { y: '-66%', scale: 1, zIndex: 10, transition: { duration: 0.9 * k, ease } },
    reveal: { y: '-6%', scale: 1.16, zIndex: 50, transition: { duration: 0.9 * k, ease, zIndex: { duration: 0 } } },
  };

  const font = (size) => ({ fontSize: `min(${size}vw, ${size * 0.27}rem)` });

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush-100 via-ivory to-powder-100"
      style={{ height: '100dvh' }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)', transition: { duration: 0.9, ease: 'easeInOut' } }}
    >
      {/* shared gradients for the envelope pieces */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="env-pink" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fbd0dc" />
            <stop offset="1" stopColor="#f5b3c7" />
          </linearGradient>
          <linearGradient id="env-blue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d6ebf8" />
            <stop offset="1" stopColor="#a9d2ec" />
          </linearGradient>
          <linearGradient id="env-blush" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#f8c2d2" />
            <stop offset="1" stopColor="#ffe8ee" />
          </linearGradient>
          <linearGradient id="env-liner" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9f4fb" />
            <stop offset="1" stopColor="#c4e1f3" />
          </linearGradient>
        </defs>
      </svg>

      <FloatingDecorations variant="petals" count={7} seed={3} />

      {/* corner florals */}
      <Flower className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rotate-12 opacity-70" />
      <Flower className="pointer-events-none absolute -right-12 top-[14%] h-32 w-32 -rotate-12 opacity-60" petal="#9fcbe8" petalAlt="#c4e1f3" />
      <Flower className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 -rotate-6 opacity-70" petal="#9fcbe8" petalAlt="#c4e1f3" />
      <Flower className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-44 rotate-6 opacity-70" />
      <Sprig className="pointer-events-none absolute -bottom-2 left-[14%] h-36 w-20 -rotate-12 opacity-80" />
      <Sprig className="pointer-events-none absolute -top-4 right-[18%] h-32 w-16 rotate-[160deg] opacity-70" />

      <div className="relative z-10 flex w-full flex-col items-center px-4">
        <motion.div animate={{ opacity: opened ? 0 : 1, y: opened ? -10 : 0 }} transition={{ duration: 0.4 * k }} className="mb-14 text-center">
          <p className="font-body text-[0.68rem] uppercase tracking-[0.4em] text-[#a2788d]">Save the dates</p>
          <h1 className="mt-2 font-script text-[2.6rem] leading-none text-[#8a4a66] sm:text-6xl">You are invited</h1>
        </motion.div>

        <button
          type="button"
          onClick={handleOpen}
          disabled={opened}
          aria-label="Open the wedding invitation"
          className="group relative block w-[min(86vw,22rem)] cursor-pointer disabled:cursor-default"
          style={{ aspectRatio: '4 / 3', perspective: '1400px' }}
        >
          {/* envelope back / liner */}
          <motion.div
            className="absolute inset-0 rounded-md shadow-[0_30px_50px_-20px_rgba(140,80,110,0.55)]"
            style={{ background: 'linear-gradient(135deg,#e9f4fb,#c4e1f3)', border: `1px solid ${EDGE}` }}
            variants={fadeAway}
            initial={false}
            animate={stage}
          />

          {/* invitation card */}
          <motion.div
            className="absolute bottom-[5%] left-[7%] right-[7%] top-[5%] rounded-[3px] bg-ivory px-3 text-center shadow-[0_6px_18px_-6px_rgba(120,70,95,0.5)]"
            style={{ border: `1px solid ${EDGE}` }}
            variants={cardVariants}
            initial={false}
            animate={stage}
          >
            <div className="pointer-events-none absolute inset-1.5 rounded-[2px] border border-gold/50" />
            <div className="relative flex h-full flex-col items-center justify-center">
              <p className="font-body uppercase tracking-[0.3em] text-[#a2788d]" style={font(2.1)}>
                Together with their families
              </p>
              <div className="mt-[3%] font-script leading-[1.15] text-[#8a4a66]" style={font(5.6)}>
                {couples.map((c, i) => (
                  <div key={c.id}>
                    {i > 0 && <div className="font-display text-[0.55em] italic text-gold-deep">and</div>}
                    <div>
                      {c.bride} <span className="text-gold-deep">&amp;</span> {c.groom}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-[3%] font-display italic text-[#7a5568]" style={font(3.4)}>
                joyfully invite you to celebrate
              </p>
            </div>
          </motion.div>

          {/* front pocket */}
          <motion.div className="absolute inset-0" style={{ zIndex: 20 }} variants={fadeAway} initial={false} animate={stage}>
            <Poly points="0,0 52,52 0,100" fill="url(#env-blue)" />
            <Poly points="100,0 48,52 100,100" fill="url(#env-pink)" />
            <Poly points="0,100 50,46 100,100" fill="url(#env-blush)" />
            <Flower className="absolute -bottom-3 left-[3%] h-16 w-16 -rotate-12" petal="#9fcbe8" petalAlt="#d6ebf8" />
            <Flower className="absolute -bottom-2 right-[5%] h-14 w-14 rotate-12" />
            <Sprig className="absolute bottom-0 left-[20%] h-16 w-9 rotate-[20deg] opacity-90" />
            <p className="absolute bottom-[7%] left-1/2 -translate-x-1/2 whitespace-nowrap font-body text-[0.5rem] uppercase tracking-[0.35em] text-gold-deep">
              Wedding Celebrations
            </p>
          </motion.div>

          {/* flap */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[56%]"
            style={{ transformOrigin: '50% 0%', transformStyle: 'preserve-3d' }}
            variants={flapVariants}
            initial={false}
            animate={stage}
          >
            <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
              <Poly points="0,0 100,0 50,100" fill="url(#env-pink)" />
            </div>
            <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateX(180deg)' }}>
              <Poly points="0,0 100,0 50,100" fill="url(#env-liner)" />
            </div>
          </motion.div>

          {/* wax-style gold seal */}
          <motion.div
            className="absolute left-1/2 top-[56%] flex h-14 w-14 items-center justify-center rounded-full"
            style={{
              x: '-50%',
              y: '-50%',
              zIndex: 40,
              background: 'radial-gradient(circle at 35% 30%, #f6e3ab, #c9a24b 55%, #8a6420)',
              boxShadow: '0 6px 14px -4px rgba(90,60,10,0.6), inset 0 0 0 3px rgba(255,244,205,0.45)',
            }}
            animate={{ scale: opened ? 0.2 : 1, opacity: opened ? 0 : 1 }}
            transition={{ duration: 0.35 * k }}
          >
            <span className="font-script text-3xl leading-none text-[#5a3d0c]">&amp;</span>
            {!opened && <span className="absolute inset-0 rounded-full border border-gold-light/80" style={{ animation: 'pulse-glow 2.2s ease-in-out infinite' }} />}
          </motion.div>
        </button>

        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={opened}
          animate={{ opacity: opened ? 0 : 1 }}
          transition={{ duration: 0.3 * k }}
          className="mt-14 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-gold/60 bg-white/60 px-7 py-3 font-body text-sm uppercase tracking-[0.25em] text-[#7a4a62] shadow-md backdrop-blur-sm active:scale-95"
        >
          <MailOpen size={18} aria-hidden />
          Open Invitation
        </motion.button>
      </div>
    </motion.div>
  );
}
