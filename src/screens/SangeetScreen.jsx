import { motion, useReducedMotion } from 'framer-motion';
import EventScreen from '../components/EventScreen';
import FloatingDecorations from '../components/FloatingDecorations';
import EventDetails from '../components/EventDetails';
import CoupleNames from '../components/CoupleNames';
import { Equalizer } from '../components/Ornaments';

function Beam({ color, x, width, delay, opacity = 0.5 }) {
  return (
    <div className="absolute top-0 h-0 w-0" style={{ left: x }}>
      <div
        className="absolute top-0 origin-top animate-sweep mix-blend-screen"
        style={{
          left: `calc(${width} / -2)`,
          width,
          height: '88svh',
          animationDelay: delay,
          opacity,
          filter: 'blur(3px)',
          background: `linear-gradient(to bottom, ${color}, transparent 88%)`,
          clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)',
        }}
      />
    </div>
  );
}

function SangeetHeading({ text }) {
  const reduce = useReducedMotion();
  return (
    <h2 aria-label={text} className="mt-3 flex justify-center font-concert text-[4.6rem] leading-none text-white neon-text sm:text-[8rem]">
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: reduce ? 0 : -90, opacity: 0, rotate: reduce ? 0 : (i % 2 ? 9 : -9) }}
          whileInView={{ y: 0, opacity: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ type: 'spring', stiffness: 260, damping: 13, delay: i * 0.07 }}
        >
          {ch}
        </motion.span>
      ))}
    </h2>
  );
}

const MARQUEE = 'SANGEET  ✦  MUSIC  ✦  DANCE  ✦  CELEBRATE  ✦  ';

export default function SangeetScreen({ event, onBack }) {
  return (
    <EventScreen variant="sangeet" onBack={onBack}>
    <section aria-labelledby="sangeet-sub" className="relative min-h-[100svh]">
      <div className="pattern-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* stage lighting stays put while guests scroll through the section */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <Beam color="#a855f7" x="16%" width="70vw" delay="0s" />
          <Beam color="#38bdf8" x="50%" width="64vw" delay="-2.3s" opacity={0.42} />
          <Beam color="#ec4899" x="84%" width="70vw" delay="-4.6s" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-neon-purple/25 to-transparent" />
          <div className="absolute -bottom-16 left-1/2 h-48 w-[120%] -translate-x-1/2 rounded-[50%] bg-neon-magenta/20 blur-3xl" style={{ animation: 'pulse-glow 2.6s ease-in-out infinite' }} />
        </div>
      </div>

      <FloatingDecorations variant="notes" seed={5} />


      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-5 pb-28 pt-24 text-center sm:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-concert text-lg tracking-[0.5em] text-neon-blue"
        >
          LIVE TONIGHT
        </motion.p>

        <SangeetHeading text={event.title.toUpperCase()} />

        <motion.p
          id="sangeet-sub"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-2 font-concert text-2xl tracking-[0.25em] text-neon-magenta neon-text"
        >
          {event.subtitle.toUpperCase()}
        </motion.p>

        <Equalizer bars={18} className="mt-7 h-12" />

        <p className="mt-7 max-w-xs font-body text-base font-light leading-relaxed text-white/75">{event.tagline}</p>

        <CoupleNames variant="sangeet" className="mt-10 space-y-1" />

        {/* scrolling marquee strip */}
        <div className="-mx-5 mt-12 w-[calc(100%+2.5rem)] overflow-hidden border-y border-neon-purple/50 bg-black/40 py-2" aria-hidden="true">
          <div className="flex w-max whitespace-nowrap font-concert text-2xl tracking-[0.3em] text-neon-magenta" style={{ animation: 'marquee 22s linear infinite' }}>
            <span>{MARQUEE.repeat(4)}</span>
            <span>{MARQUEE.repeat(4)}</span>
          </div>
        </div>

        <div className="mt-12 w-full">
          <EventDetails event={event} variant="sangeet" />
        </div>
      </div>

      {/* stage-floor equaliser */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-32 items-end justify-center" aria-hidden="true">
        <Equalizer bars={28} className="mb-6 h-10 opacity-60" />
      </div>
    </section>
    </EventScreen>
  );
}
