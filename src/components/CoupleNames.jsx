import { motion } from 'framer-motion';
import { couples } from '../data/weddingData';

const STYLES = {
  engagement: {
    wrap: 'text-[#8a4a66]',
    name: 'font-script text-[2.3rem] leading-[1.15] sm:text-6xl',
    amp: 'text-gold-deep',
    and: 'font-display text-xl italic text-gold-deep',
  },
  sangeet: {
    wrap: 'text-white',
    name: 'font-concert text-[2rem] uppercase leading-[1.1] tracking-[0.12em] sm:text-5xl neon-text',
    amp: 'text-neon-magenta',
    and: 'font-concert text-sm tracking-[0.5em] text-neon-blue',
  },
  wedding: {
    wrap: '',
    name: 'font-royal text-[1.35rem] uppercase leading-snug tracking-[0.16em] sm:text-3xl gold-text',
    amp: 'text-ivory',
    and: 'font-display text-xl italic text-ivory/80',
  },
};

export default function CoupleNames({ variant = 'engagement', className = '' }) {
  const s = STYLES[variant];
  return (
    <div className={`${s.wrap} ${className}`}>
      {couples.map((c, i) => (
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.9, delay: i * 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {i > 0 && <div className={`my-2 ${s.and}`}>{variant === 'sangeet' ? 'AND' : 'and'}</div>}
          <p className={s.name}>
            {c.bride} <span className={s.amp}>&amp;</span> {c.groom}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
