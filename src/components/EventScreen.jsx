import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

const BACKGROUND = {
  engagement: 'bg-gradient-to-b from-blush-100 via-powder-50 to-powder-100',
  sangeet: 'bg-neon-night',
  wedding: 'bg-gradient-to-b from-maroon-900 via-maroon-800 to-maroon-900',
};

const BACK_STYLE = {
  engagement: 'border-gold/50 bg-white/75 text-[#6b3f55]',
  sangeet: 'border-neon-purple/70 bg-black/45 text-white shadow-[0_0_14px_-2px_rgba(168,85,247,0.8)]',
  wedding: 'border-gold/60 bg-maroon-900/75 text-gold-light',
};

// Each world enters in its own way, kept short so navigation feels quick.
const TRANSITION = {
  engagement: { initial: { opacity: 0, scale: 1.04 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.98 } },
  sangeet: { initial: { opacity: 0, y: 48 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 28 } },
  wedding: { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 1.03 } },
};

/**
 * Full-screen shell shared by every event: themed background, enter/exit
 * transition, its own scroll area (for short phones) and the back button.
 */
export default function EventScreen({ variant, onBack, children }) {
  const t = TRANSITION[variant];
  return (
    <motion.div
      className={`fixed inset-0 z-30 overflow-y-auto overflow-x-hidden overscroll-contain ${BACKGROUND[variant]}`}
      initial={t.initial}
      animate={t.animate}
      exit={{ ...t.exit, transition: { duration: 0.3 } }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* zero-height sticky rail keeps the button pinned while the screen scrolls */}
      <div className="sticky top-0 z-40 h-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to all celebrations"
          style={{ top: 'max(1rem, env(safe-area-inset-top))', left: 'max(1rem, env(safe-area-inset-left))' }}
          className={`absolute flex h-11 items-center gap-1 rounded-full border py-2 pl-2.5 pr-4 text-xs font-medium uppercase tracking-[0.18em] shadow-lg backdrop-blur-md transition-transform active:scale-95 ${BACK_STYLE[variant]}`}
        >
          <ChevronLeft size={18} aria-hidden />
          Back
        </button>
      </div>
      {children}
    </motion.div>
  );
}
