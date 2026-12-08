import { motion } from 'framer-motion';
import EventScreen from '../components/EventScreen';
import FloatingDecorations from '../components/FloatingDecorations';
import EventDetails from '../components/EventDetails';
import CoupleNames from '../components/CoupleNames';
import RevealText from '../components/RevealText';
import { Divider, Flower, RingMotif, Sprig } from '../components/Ornaments';

const sway = (dur, delay = '0s') => ({ animation: `sway ${dur} ease-in-out ${delay} infinite alternate` });

export default function EngagementScreen({ event, onBack }) {
  return (
    <EventScreen variant="engagement" onBack={onBack}>
      <section aria-labelledby="engagement-heading" className="relative min-h-[100svh]">
        {/* soft colour washes */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blush-200/60 blur-3xl" />
          <div className="absolute -right-24 top-[40%] h-80 w-80 rounded-full bg-powder-200/70 blur-3xl" />
          <div className="absolute -left-20 bottom-[10%] h-72 w-72 rounded-full bg-blush-100 blur-3xl" />
        </div>

        {/* gently swaying florals */}
        <div className="pointer-events-none absolute -left-12 top-[6%] z-0 opacity-80" style={sway('9s')} aria-hidden="true">
          <Flower className="h-40 w-40" />
        </div>
        <div className="pointer-events-none absolute -right-14 top-[30%] z-0 opacity-80" style={sway('11s', '-3s')} aria-hidden="true">
          <Flower className="h-36 w-36" petal="#9fcbe8" petalAlt="#c4e1f3" />
        </div>
        <div className="pointer-events-none absolute -left-6 bottom-[12%] z-0 opacity-90" style={sway('10s', '-5s')} aria-hidden="true">
          <Sprig className="h-44 w-24 -rotate-12" />
        </div>
        <div className="pointer-events-none absolute -right-4 bottom-[18%] z-0 opacity-90" style={sway('12s', '-2s')} aria-hidden="true">
          <Sprig className="h-40 w-20 rotate-12" bud="#9fcbe8" />
        </div>

        <FloatingDecorations variant="petals" seed={11} />

        <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-5 pb-24 pt-24 text-center sm:pt-28">
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.38em' }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="font-body text-[0.7rem] uppercase text-[#a2788d]"
          >
            The first celebration
          </motion.p>

          <RingMotif className="mt-6 h-20 w-32" />

          <RevealText
            as="h2"
            text={event.title}
            className="mt-4 font-script text-[4.2rem] leading-none text-[#8a4a66] sm:text-8xl"
            delay={0.3}
          />
          <motion.p
            id="engagement-heading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-3 font-display text-xl italic text-[#7a5568]"
          >
            {event.subtitle}
          </motion.p>

          <Divider className="mt-6 h-3 w-44" />
          <p className="mt-5 max-w-xs font-display text-lg leading-relaxed text-[#7a5568]">{event.tagline}</p>

          <CoupleNames variant="engagement" className="mt-10 space-y-1" />

          <div className="mt-12 w-full">
            <EventDetails event={event} variant="engagement" />
          </div>
        </div>
      </section>
    </EventScreen>
  );
}
