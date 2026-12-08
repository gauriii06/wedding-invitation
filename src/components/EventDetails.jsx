import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin, Sparkles } from 'lucide-react';
import CountdownTimer from './CountdownTimer';
import AddToCalendar from './AddToCalendar';
import GoogleMapsButton from './GoogleMapsButton';
import { CornerOrnament, Divider } from './Ornaments';
import { formatEventDate, formatShortDate } from '../utils/format';

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
};

function Row({ icon: Icon, label, children, iconClass, labelClass, textClass }) {
  return (
    <div className="flex items-start gap-3.5">
      <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${iconClass}`}>
        <Icon size={17} aria-hidden />
      </span>
      <div className="min-w-0">
        <p className={`text-[0.65rem] uppercase tracking-[0.22em] ${labelClass}`}>{label}</p>
        <div className={`${textClass} break-words [overflow-wrap:anywhere]`}>{children}</div>
      </div>
    </div>
  );
}

/* ---------- Engagement: soft pastel card ---------- */
function SoftCard({ event }) {
  const rowProps = {
    iconClass: 'bg-gradient-to-br from-blush-200 to-powder-200 text-[#8a4a66]',
    labelClass: 'text-[#a2788d]',
    textClass: 'font-display text-xl leading-snug text-[#4f2d40]',
  };
  return (
    <motion.article {...reveal} className="relative mx-auto w-full max-w-md rounded-[2rem] border border-gold/40 bg-ivory/85 p-6 shadow-[0_30px_60px_-30px_rgba(160,90,120,0.55)] backdrop-blur-md sm:p-8">
      <div className="pointer-events-none absolute inset-2 rounded-[1.6rem] border border-dashed border-gold/30" />
      <div className="relative space-y-5">
        <Row icon={CalendarDays} label="Date" {...rowProps}>{formatEventDate(event)}</Row>
        <Row icon={Clock} label="Time" {...rowProps}>{event.timeLabel}</Row>
        <Row icon={MapPin} label="Venue" {...rowProps}>
          <p>{event.venueName}</p>
          <p className="mt-1 font-body text-sm font-light leading-relaxed text-[#7a5568]">{event.address}</p>
        </Row>
        <Divider className="mx-auto h-3 w-40" />
        <CountdownTimer targetISO={event.startISO} variant="engagement" />
        <div className="grid gap-3 pt-1 sm:grid-cols-2">
          <AddToCalendar event={event} variant="engagement" />
          <GoogleMapsButton event={event} variant="engagement" />
        </div>
      </div>
    </motion.article>
  );
}

/* ---------- Sangeet: concert ticket ---------- */
function Ticket({ event }) {
  const d = formatShortDate(event);
  const rowProps = {
    iconClass: 'bg-neon-purple/20 text-neon-blue ring-1 ring-neon-purple/50',
    labelClass: 'text-neon-magenta font-concert tracking-[0.3em]',
    textClass: 'font-body text-base text-white/90',
  };
  return (
    <motion.article {...reveal} className="relative mx-auto w-full max-w-md text-white">
      <div className="overflow-hidden rounded-2xl border border-neon-purple/60 bg-gradient-to-b from-[#1a0b3a] to-[#0d0620] shadow-[0_0_50px_-10px_rgba(168,85,247,0.7)]">
        <div className="flex items-stretch">
          <div className="flex w-24 shrink-0 flex-col items-center justify-center bg-gradient-to-b from-neon-purple via-neon-magenta to-neon-purple py-5 text-center font-concert">
            <span className="text-sm tracking-[0.3em] opacity-90">{d.weekday}</span>
            <span className="text-5xl leading-none">{d.day}</span>
            <span className="text-xl tracking-[0.25em]">{d.month}</span>
          </div>
          <div className="flex-1 space-y-4 p-5">
            <p className="font-concert text-sm tracking-[0.4em] text-neon-blue">ALL ACCESS PASS</p>
            <Row icon={Clock} label="DOORS" {...rowProps}>{event.timeLabel}</Row>
            <Row icon={MapPin} label="VENUE" {...rowProps}>
              <p>{event.venueName}</p>
              <p className="mt-0.5 text-sm font-light text-white/70">{event.address}</p>
            </Row>
          </div>
        </div>

        {/* perforation with notches */}
        <div className="relative my-1 h-6">
          <span className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-neon-night" />
          <span className="absolute -right-3 top-0 h-6 w-6 rounded-full bg-neon-night" />
          <div className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-neon-purple/50" />
        </div>

        <div className="space-y-5 p-5 pt-3">
          <CountdownTimer targetISO={event.startISO} variant="sangeet" />
          <div className="grid gap-3 sm:grid-cols-2">
            <AddToCalendar event={event} variant="sangeet" />
            <GoogleMapsButton event={event} variant="sangeet" />
          </div>
          <div
            aria-hidden="true"
            className="h-9 w-full opacity-60"
            style={{
              background:
                'repeating-linear-gradient(90deg,#fff 0 2px,transparent 2px 5px,#fff 5px 6px,transparent 6px 11px,#fff 11px 14px,transparent 14px 17px)',
            }}
          />
        </div>
      </div>
    </motion.article>
  );
}

/* ---------- Wedding: royal framed card ---------- */
function RoyalCard({ event }) {
  const rowProps = {
    iconClass: 'border border-gold/60 bg-maroon-900/70 text-gold',
    labelClass: 'font-royal text-gold/80',
    textClass: 'font-display text-xl leading-snug text-ivory',
  };
  return (
    <motion.article {...reveal} className="relative mx-auto w-full max-w-md bg-gradient-to-b from-maroon-700 via-maroon-800 to-maroon-900 p-1.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="relative border-2 border-gold/80 p-1.5">
        <div className="pattern-jaali relative border border-gold/50 px-5 pb-7 pt-9 sm:px-8">
          <CornerOrnament className="absolute left-1 top-1 h-10 w-10" />
          <CornerOrnament className="absolute right-1 top-1 h-10 w-10 -scale-x-100" />
          <CornerOrnament className="absolute bottom-1 left-1 h-10 w-10 -scale-y-100" />
          <CornerOrnament className="absolute bottom-1 right-1 h-10 w-10 -scale-100" />
          <div className="relative space-y-5">
            <Row icon={CalendarDays} label="Date" {...rowProps}>{formatEventDate(event)}</Row>
            <Row icon={Clock} label="Time" {...rowProps}>{event.timeLabel}</Row>
            {event.muhurat && (
              <Row icon={Sparkles} label="Muhurat" {...rowProps}>
                <span className="gold-text font-semibold">{event.muhurat}</span>
              </Row>
            )}
            <Row icon={MapPin} label="Venue" {...rowProps}>
              <p>{event.venueName}</p>
              <p className="mt-1 font-body text-sm font-light leading-relaxed text-ivory/70">{event.address}</p>
            </Row>
            <Divider className="mx-auto h-3 w-40" />
            <CountdownTimer targetISO={event.startISO} variant="wedding" />
            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              <AddToCalendar event={event} variant="wedding" />
              <GoogleMapsButton event={event} variant="wedding" />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function EventDetails({ event, variant }) {
  if (variant === 'sangeet') return <Ticket event={event} />;
  if (variant === 'wedding') return <RoyalCard event={event} />;
  return <SoftCard event={event} />;
}
