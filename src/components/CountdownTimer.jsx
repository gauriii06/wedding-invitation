import { useCountdown } from '../hooks/useCountdown';

const VARIANTS = {
  engagement: {
    box: 'bg-white/70 border border-gold/40 text-[#6b3f55] shadow-[0_6px_20px_-10px_rgba(236,143,171,0.6)] rounded-2xl',
    num: 'font-display font-semibold',
    label: 'text-[#9a6a80]',
    message: 'font-script text-3xl text-[#b5547b]',
  },
  sangeet: {
    box: 'bg-white/5 border border-neon-purple/50 text-white rounded-lg shadow-[0_0_18px_-4px_rgba(168,85,247,0.7)] backdrop-blur-sm',
    num: 'font-concert tracking-wider neon-text',
    label: 'text-neon-blue/90',
    message: 'font-concert text-3xl tracking-widest text-neon-magenta neon-text',
  },
  wedding: {
    box: 'bg-maroon-900/60 border border-gold/60 text-gold-light rounded-t-full rounded-b-md',
    num: 'font-royal font-semibold',
    label: 'text-gold/90',
    message: 'font-royal text-xl tracking-[0.2em] text-gold-light',
  },
};

const STARTED_TEXT = {
  engagement: 'The celebration has begun',
  sangeet: "IT'S SHOWTIME",
  wedding: 'The auspicious hour has arrived',
};

const pad = (n) => String(n).padStart(2, '0');

export default function CountdownTimer({ targetISO, variant = 'engagement' }) {
  const { days, hours, minutes, seconds, started, invalid } = useCountdown(targetISO);
  const v = VARIANTS[variant];

  if (invalid) return null;

  if (started) {
    return (
      <p className={`text-center ${v.message}`} role="status">
        {STARTED_TEXT[variant]}
      </p>
    );
  }

  const units = [
    ['Days', days >= 100 ? String(days) : pad(days)],
    ['Hours', pad(hours)],
    ['Mins', pad(minutes)],
    ['Secs', pad(seconds)],
  ];

  return (
    <div role="timer" aria-label="Countdown to the event" className="grid grid-cols-4 gap-2 sm:gap-3">
      {units.map(([label, value]) => (
        <div key={label} className={`flex flex-col items-center justify-center px-1 py-3 sm:py-4 ${v.box}`}>
          <span className={`text-2xl leading-none sm:text-3xl tabular-nums ${v.num}`}>{value}</span>
          <span className={`mt-1.5 text-[0.6rem] uppercase tracking-[0.18em] ${v.label}`}>{label}</span>
        </div>
      ))}
    </div>
  );
}
