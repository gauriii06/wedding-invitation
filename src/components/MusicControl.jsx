import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

const TONES = {
  light: 'bg-white/70 text-[#6b3f55] border-gold/50',
  dark: 'bg-black/40 text-white border-white/30',
  royal: 'bg-maroon-900/70 text-gold-light border-gold/60',
};

/**
 * Small, persistent mute toggle.
 * muted      -> VolumeX
 * playing    -> Volume2
 * unavailable (not muted but nothing is playing, e.g. files not added yet)
 *            -> dimmed Volume2 so it never claims sound that isn't there
 */
export default function MusicControl({ visible, muted, playing, onToggle, tone = 'light' }) {
  const unavailable = !muted && !playing;
  const label = muted ? 'Unmute music' : unavailable ? 'Music unavailable – tap to mute' : 'Mute music';

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="music-control"
          type="button"
          onClick={onToggle}
          aria-label={label}
          aria-pressed={muted}
          title={label}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.4 }}
          style={{ top: 'max(1rem, env(safe-area-inset-top))', right: 'max(1rem, env(safe-area-inset-right))' }}
          className={`fixed z-50 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md shadow-lg transition-colors duration-500 ${TONES[tone]}`}
        >
          {!muted && playing && (
            <span className="absolute inset-0 rounded-full border border-current opacity-30" style={{ animation: 'pulse-glow 2.4s ease-in-out infinite' }} />
          )}
          {muted ? <VolumeX size={19} aria-hidden /> : <Volume2 size={19} aria-hidden className={unavailable ? 'opacity-50' : ''} />}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
