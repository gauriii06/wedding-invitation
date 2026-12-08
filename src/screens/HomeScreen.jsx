import { motion } from 'framer-motion';
import EventCard from '../components/EventCard';
import FloatingDecorations from '../components/FloatingDecorations';
import { Divider } from '../components/Ornaments';
import { closing, couples, events, families } from '../data/weddingData';

/** Event selection: three themed cards, tapped to open each invitation. */
export default function HomeScreen({ onOpen }) {
  return (
    <motion.div
      className="fixed inset-0 z-20 overflow-y-auto overflow-x-hidden overscroll-contain bg-gradient-to-b from-ivory via-blush-50 to-powder-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative min-h-full">
        <FloatingDecorations variant="petals" count={5} seed={2} />

        <div className="relative z-10 mx-auto flex w-full max-w-md flex-col px-5 pb-12 pt-16 md:max-w-5xl md:pt-20">
          <motion.header
            className="mb-8 text-center md:mb-12"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="font-body text-[0.65rem] uppercase tracking-[0.4em] text-[#a2788d]">Three celebrations · Three worlds</p>
            <div className="mt-3 font-script text-[2rem] leading-[1.2] text-[#8a4a66] sm:text-5xl">
              {couples.map((c) => (
                <p key={c.id}>
                  {c.bride} <span className="text-gold-deep">&amp;</span> {c.groom}
                </p>
              ))}
            </div>
            <Divider className="mx-auto mt-4 h-3 w-40" />
            <p className="mt-4 font-display text-lg italic text-[#7a5568]">Tap a celebration to open its invitation</p>
          </motion.header>

          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            {events.map((event, i) => (
              <EventCard key={event.id} event={event} variant={event.id} index={i} onOpen={onOpen} />
            ))}
          </div>

          <motion.footer
            className="mt-10 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <p className="font-script text-3xl text-gold-deep">{closing.signoff}</p>
            <p className="mx-auto mt-2 max-w-xs font-body text-[0.62rem] uppercase leading-relaxed tracking-[0.25em] text-[#a2788d]">{families.hosts}</p>
          </motion.footer>
        </div>
      </div>
    </motion.div>
  );
}
