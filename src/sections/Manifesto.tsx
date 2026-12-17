import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { EASE, Reveal, WordsReveal, useReducedMotion } from '../components/motion-primitives';

/** Psycho-style manifesto / quote band between Hero and About (Screenshot 2 top). */
export default function Manifesto() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-[1100px] px-5 text-center sm:px-6 md:px-10">
        {/* 5 crimson stars */}
        <div className="flex items-center justify-center gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span
              key={i}
              initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0, rotate: -30 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: EASE }}
              className="text-[#ff0a0a]"
            >
              <Star size={20} className="fill-[#ff0a0a]" />
            </motion.span>
          ))}
        </div>

        {/* Bold centered uppercase condensed manifesto */}
        <h2 className="mt-7 font-display text-[8.5vw] uppercase leading-[0.94] tracking-[0.01em] text-white sm:text-5xl md:text-6xl">
          <WordsReveal
            text="EVERY SYSTEM HAS A STORY. I ENGINEER IT INTO SOMETHING INTENSE, INTENTIONAL, AND IMPOSSIBLE TO IGNORE."
            accentWords={['INTENSE,', 'INTENTIONAL,']}
            accentClass="text-[#ff0a0a]"
          />
        </h2>

        {/* Signature + crimson dot + role */}
        <Reveal delay={0.25} y={24}>
          <div className="mt-10 flex flex-col items-center">
            <span className="font-display text-2xl tracking-[0.04em] text-white sm:text-3xl">
              SHRI VARSHAN J
            </span>
            <motion.span
              aria-hidden
              animate={reduced ? undefined : { scale: [1, 1.35, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="my-2 h-2.5 w-2.5 rounded-full bg-[#ff0a0a] shadow-[0_0_12px_rgba(255,10,10,0.85)]"
            />
            <span className="font-mono text-[10px] tracking-[0.28em] text-[#ff0a0a] uppercase">
              FULL-STACK &amp; AI ENGINEER
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
