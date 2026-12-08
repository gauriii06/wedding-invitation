import { motion, useReducedMotion } from 'framer-motion';
import EventScreen from '../components/EventScreen';
import FloatingDecorations from '../components/FloatingDecorations';
import EventDetails from '../components/EventDetails';
import CoupleNames from '../components/CoupleNames';
import { CornerOrnament, Diya, Divider, Mandala } from '../components/Ornaments';

function DoorFace({ side }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-maroon-600 via-maroon-700 to-maroon-800" style={{ backfaceVisibility: 'hidden' }}>
      <div className="absolute inset-2.5 border border-gold/80" />
      <div className="pattern-jaali absolute inset-5 border border-gold/40" />
      <div className="absolute inset-x-5 top-[18%] h-px bg-gold/50" />
      <div className="absolute inset-x-5 bottom-[18%] h-px bg-gold/50" />
      <div
        className={`absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-deep shadow-[0_0_10px_rgba(241,217,160,0.7)] ${
          side === 'left' ? 'right-3' : 'left-3'
        }`}
      />
    </div>
  );
}

function PalaceDoors({ event }) {
  const reduce = useReducedMotion();
  const swing = { duration: reduce ? 0.01 : 2, ease: [0.65, 0, 0.3, 1], delay: reduce ? 0 : 0.5 };
  const viewport = { once: true, amount: 0.55 };

  return (
    <div className="relative mx-auto aspect-[3/4] w-[min(86vw,24rem)]" style={{ perspective: '1600px' }}>
      {/* glow behind the arch */}
      <div className="absolute -inset-6 rounded-t-[50%] bg-gold/20 blur-3xl" style={{ animation: 'pulse-glow 4s ease-in-out infinite' }} aria-hidden="true" />

      <div className="absolute inset-0 overflow-hidden rounded-t-[50%] border-[3px] border-gold bg-maroon-900 shadow-[0_0_0_6px_rgba(42,5,8,0.9),0_0_0_8px_rgba(201,162,75,0.55),0_30px_70px_-20px_rgba(0,0,0,0.9)]">
        {/* palace interior */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 38%, #b3222f 0%, #5a0f18 48%, #2a0508 100%)' }} />
        <Mandala className="absolute left-1/2 top-[34%] w-[120%] -translate-x-1/2 -translate-y-1/2 opacity-60" style={{ animation: 'spin-slow 140s linear infinite' }} />

        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewport}
          transition={{ duration: reduce ? 0.01 : 1.4, delay: reduce ? 0 : 1.5 }}
        >
          <p className="font-royal text-[0.62rem] tracking-[0.45em] text-gold-light/90">THE ROYAL VIVAAH</p>
          <h2 id="wedding-heading" className="gold-text mt-3 font-royal text-[2.9rem] font-semibold leading-none sm:text-6xl">
            {event.title}
          </h2>
          <Divider className="mt-4 h-3 w-36" />
          <p className="mt-4 max-w-[13rem] font-display text-base italic leading-snug text-ivory/85">{event.subtitle}</p>
          <div className="absolute inset-x-0 bottom-[7%] flex items-end justify-center gap-24">
            <Diya className="h-14 w-14" />
            <Diya className="h-14 w-14" />
          </div>
        </motion.div>

        {/* the doors */}
        <motion.div
          className="absolute inset-y-0 left-0 w-1/2"
          style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
          initial={{ rotateY: 0 }}
          whileInView={{ rotateY: -104 }}
          viewport={viewport}
          transition={swing}
        >
          <DoorFace side="left" />
        </motion.div>
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2"
          style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
          initial={{ rotateY: 0 }}
          whileInView={{ rotateY: 104 }}
          viewport={viewport}
          transition={swing}
        >
          <DoorFace side="right" />
        </motion.div>
      </div>
    </div>
  );
}

export default function WeddingScreen({ event, onBack }) {
  return (
    <EventScreen variant="wedding" onBack={onBack}>
    <section aria-labelledby="wedding-heading" className="relative min-h-[100svh]">
      <div className="pattern-jaali pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(201,162,75,0.2), transparent 55%)' }} aria-hidden="true" />

      <FloatingDecorations variant="gold" seed={9} />

      {/* ornamental frame */}
      <div className="pointer-events-none absolute inset-3 z-10 border border-gold/50 sm:inset-5" aria-hidden="true">
        <CornerOrnament className="absolute -left-px -top-px h-12 w-12" />
        <CornerOrnament className="absolute -right-px -top-px h-12 w-12 -scale-x-100" />
        <CornerOrnament className="absolute -bottom-px -left-px h-12 w-12 -scale-y-100" />
        <CornerOrnament className="absolute -bottom-px -right-px h-12 w-12 -scale-100" />
      </div>


      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-8 pb-20 pt-24 text-center sm:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 font-royal text-[0.7rem] tracking-[0.5em] text-gold/90"
        >
          THE GRAND CELEBRATION
        </motion.p>

        <PalaceDoors event={event} />

        <p className="mt-12 max-w-xs font-display text-lg italic leading-relaxed text-ivory/85">{event.tagline}</p>

        <CoupleNames variant="wedding" className="mt-9 space-y-1" />

        <div className="mt-12 w-full">
          <EventDetails event={event} variant="wedding" />
        </div>
      </div>
    </section>
    </EventScreen>
  );
}
