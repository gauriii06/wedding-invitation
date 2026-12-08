import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { CornerOrnament, Diya, Equalizer, Flower, Mandala, Sprig } from './Ornaments';
import { formatCardDate } from '../utils/format';

/* ---------- themed artwork (decorative, behind the text) ---------- */

function EngagementArt() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute -right-10 top-4 h-40 w-40 rounded-full bg-powder-200/70 blur-2xl" />
      <div className="absolute -left-10 bottom-0 h-36 w-36 rounded-full bg-blush-200/60 blur-2xl" />
      <div className="absolute -right-12 -top-12 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6 md:-right-8 md:-top-8">
        <Flower className="h-44 w-44 md:h-56 md:w-56" style={{ animation: 'spin-slow 120s linear infinite' }} />
      </div>
      <div className="absolute -bottom-6 right-3 opacity-90 transition-transform duration-700 group-hover:-translate-y-1 md:bottom-2 md:right-6">
        <Flower className="h-20 w-20 md:h-24 md:w-24" petal="#9fcbe8" petalAlt="#c4e1f3" />
      </div>
      <Sprig className="absolute bottom-0 right-[30%] hidden h-20 w-10 rotate-12 opacity-80 md:block" />
    </div>
  );
}

function SangeetArt() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="pattern-dots absolute inset-0" />
      <div
        className="absolute -top-2 right-[12%] h-[120%] w-[55%] origin-top animate-sweep mix-blend-screen"
        style={{ background: 'linear-gradient(to bottom, rgba(168,85,247,0.7), transparent 85%)', clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)' }}
      />
      <div
        className="absolute -top-2 right-[-8%] h-[120%] w-[50%] origin-top animate-sweep mix-blend-screen"
        style={{ animationDelay: '-3s', background: 'linear-gradient(to bottom, rgba(236,72,153,0.6), transparent 85%)', clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)' }}
      />
      <div className="absolute -bottom-10 left-1/2 h-24 w-[110%] -translate-x-1/2 rounded-[50%] bg-neon-magenta/25 blur-3xl" />
      <Equalizer bars={11} className="absolute right-4 top-4 h-12 opacity-90 transition-transform duration-500 group-hover:scale-y-110 md:right-6 md:top-6 md:h-16" />
    </div>
  );
}

function WeddingArt() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="pattern-jaali absolute inset-0 opacity-70" />
      <Mandala className="absolute -right-16 top-1/2 h-64 w-64 -translate-y-1/2 opacity-70 md:-top-10 md:left-1/2 md:right-auto md:h-80 md:w-80 md:-translate-x-1/2 md:translate-y-0" />
      {/* palace arch with a diya */}
      <div className="absolute bottom-5 right-5 top-5 w-[27%] overflow-hidden rounded-t-full border-2 border-gold/80 bg-gradient-to-b from-royal-red/70 to-maroon-900 md:bottom-auto md:left-1/2 md:right-auto md:top-8 md:h-[46%] md:w-[44%] md:-translate-x-1/2">
        <div className="absolute inset-1 rounded-t-full border border-gold/40" />
        <Diya className="absolute inset-x-0 bottom-1 mx-auto h-12 w-12 transition-transform duration-700 group-hover:scale-110" />
      </div>
      <div className="absolute inset-2 border border-gold/60" />
      <CornerOrnament className="absolute left-2.5 top-2.5 h-7 w-7" />
      <CornerOrnament className="absolute bottom-2.5 left-2.5 h-7 w-7 -scale-y-100" />
    </div>
  );
}

const THEMES = {
  engagement: {
    shell: 'border border-gold/50 bg-gradient-to-br from-blush-100 via-ivory to-powder-100 shadow-[0_24px_40px_-24px_rgba(190,100,140,0.6)] hover:shadow-[0_30px_50px_-20px_rgba(190,100,140,0.7)]',
    eyebrow: 'font-body text-[0.62rem] tracking-[0.35em] text-[#a2788d]',
    title: 'font-script text-[2.9rem] leading-[1.05] text-[#8a4a66] md:text-5xl',
    tagline: 'font-display text-lg italic leading-snug text-[#7a5568]',
    date: 'font-body text-[0.7rem] tracking-[0.12em] text-[#8a4a66]',
    arrow: 'bg-white/70 text-[#8a4a66] border border-gold/50',
    Art: EngagementArt,
  },
  sangeet: {
    shell: 'border border-neon-purple/60 bg-gradient-to-br from-[#1b0b3f] via-neon-night to-[#2a0a3a] shadow-[0_0_40px_-12px_rgba(168,85,247,0.8)] hover:shadow-[0_0_55px_-8px_rgba(236,72,153,0.8)]',
    eyebrow: 'font-concert text-sm tracking-[0.4em] text-neon-blue',
    title: 'font-concert text-[3.1rem] leading-none tracking-[0.06em] text-white neon-text md:text-[3.4rem]',
    tagline: 'font-body text-sm font-light leading-snug text-white/75',
    date: 'font-concert text-sm tracking-[0.14em] text-neon-magenta',
    arrow: 'bg-neon-purple/30 text-white border border-neon-purple/70',
    Art: SangeetArt,
  },
  wedding: {
    shell: 'bg-gradient-to-br from-maroon-700 via-maroon-800 to-maroon-900 shadow-[0_26px_44px_-22px_rgba(0,0,0,0.85)] hover:shadow-[0_30px_55px_-18px_rgba(201,162,75,0.45)]',
    eyebrow: 'font-royal text-[0.6rem] tracking-[0.4em] text-gold/90',
    title: 'gold-text font-royal text-[2.1rem] font-semibold leading-tight md:text-4xl',
    tagline: 'font-display text-lg italic leading-snug text-ivory/85',
    date: 'font-royal text-[0.65rem] tracking-[0.12em] text-gold-light',
    arrow: 'bg-maroon-900/70 text-gold-light border border-gold/70',
    Art: WeddingArt,
  },
};

const ORDINAL = { engagement: 'I', sangeet: 'II', wedding: 'III' };

export default function EventCard({ event, variant, index, onOpen }) {
  const t = THEMES[variant];
  const { Art } = t;
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(event.id)}
      aria-label={`Open the ${event.title} invitation`}
      initial={{ opacity: 0, y: 34 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25 + index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.97 }}
      className={`group relative isolate block min-h-[11rem] w-full overflow-hidden rounded-[1.75rem] text-left transition-shadow duration-500 md:min-h-[27rem] ${t.shell}`}
    >
      <Art />
      <div className="relative z-10 flex h-full min-h-[inherit] flex-col justify-end gap-1.5 p-5 pr-[30%] md:p-7 md:pr-7">
        <p className={`uppercase ${t.eyebrow}`}>Celebration {ORDINAL[variant]}</p>
        <h2 className={t.title}>{event.title}</h2>
        <p className={t.tagline}>{event.cardTagline}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className={`inline-flex items-center gap-1.5 whitespace-nowrap uppercase ${t.date}`}>
            <CalendarDays size={15} aria-hidden />
            {formatCardDate(event)}
          </span>
          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1 ${t.arrow}`} aria-hidden="true">
            <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </motion.button>
  );
}
