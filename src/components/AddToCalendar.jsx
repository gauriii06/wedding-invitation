import { useEffect, useRef, useState } from 'react';
import { CalendarPlus, Check } from 'lucide-react';
import { couples, coupleNames } from '../data/weddingData';
import { downloadICS } from '../utils/calendar';

export const buttonStyles = {
  engagement:
    'rounded-full bg-gradient-to-r from-blush-300 to-powder-300 text-[#4a2a3b] shadow-[0_8px_20px_-8px_rgba(236,143,171,0.8)]',
  sangeet:
    'rounded-md bg-gradient-to-r from-neon-purple to-neon-magenta text-white shadow-[0_0_22px_-2px_rgba(236,72,153,0.7)] font-concert tracking-widest text-lg',
  wedding:
    'rounded-sm bg-gradient-to-b from-gold-light via-gold to-gold-deep text-maroon-900 font-royal tracking-widest shadow-[0_8px_22px_-8px_rgba(201,162,75,0.9)]',
};

export const ghostButtonStyles = {
  engagement: 'rounded-full border border-gold/60 text-[#6b3f55] bg-white/60',
  sangeet: 'rounded-md border border-neon-blue/70 text-neon-blue bg-white/5 font-concert tracking-widest text-lg',
  wedding: 'rounded-sm border border-gold/70 text-gold-light bg-maroon-900/50 font-royal tracking-widest',
};

export default function AddToCalendar({ event, variant = 'engagement' }) {
  const [saved, setSaved] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = () => {
    try {
      const names = couples.map(coupleNames).join(' and ');
      downloadICS({ ...event, summary: `${event.title} – ${names}` });
      setSaved(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setSaved(false), 2400);
    } catch (err) {
      console.error('Could not create calendar file', err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 px-5 py-3 text-sm font-medium uppercase tracking-wider transition-transform active:scale-[0.97] ${buttonStyles[variant]}`}
    >
      {saved ? <Check size={18} aria-hidden /> : <CalendarPlus size={18} aria-hidden />}
      <span>{saved ? 'Calendar file saved' : 'Add to Calendar'}</span>
    </button>
  );
}
