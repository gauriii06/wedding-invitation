import { motion, useReducedMotion } from 'framer-motion';

/**
 * Word-by-word masked reveal that plays when the text scrolls into view.
 * `as` lets you keep correct heading semantics (h1/h2/p).
 */
export default function RevealText({ text, as = 'h2', className = '', delay = 0, stagger = 0.09 }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] ?? motion.h2;
  const words = text.split(' ');

  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: reduce ? 0 : stagger, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: '115%', opacity: 0 },
              shown: { y: '0%', opacity: 1, transition: { duration: reduce ? 0.01 : 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
