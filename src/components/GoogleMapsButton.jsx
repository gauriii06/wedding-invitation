import { Navigation } from 'lucide-react';
import { ghostButtonStyles } from './AddToCalendar';
import { mapsDirectionsUrl } from '../utils/format';

export default function GoogleMapsButton({ event, variant = 'engagement' }) {
  const query = [event.venueName, event.address].filter(Boolean).join(', ');
  return (
    <a
      href={mapsDirectionsUrl(query)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 px-5 py-3 text-sm font-medium uppercase tracking-wider transition-transform active:scale-[0.97] ${ghostButtonStyles[variant]}`}
    >
      <Navigation size={18} aria-hidden />
      <span>Get Directions</span>
    </a>
  );
}
