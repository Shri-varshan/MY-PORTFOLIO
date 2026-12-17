import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE } from './motion-primitives';

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      return;
    }
    const iv = window.setInterval(() => {
      setCount((c) => {
        if (c >= 100) {
          window.clearInterval(iv);
          return 100;
        }
        return c + Math.ceil(Math.random() * 11);
      });
    }, 35);
    return () => window.clearInterval(iv);
  }, []);

  useEffect(() => {
    if (count >= 100) {
      const t = window.setTimeout(() => setDone(true), 280);
      return () => window.clearTimeout(t);
    }
  }, [count]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.85, ease: EASE }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="flex flex-col items-center"
          >
            <span className="font-display text-5xl tracking-tight text-[#ff0a0a] sm:text-6xl">
              SHRI VARSHAN J<span className="text-white">.</span>
            </span>
            <span className="mt-1 h-2 w-2 rounded-full bg-[#ff0a0a]" />
          </motion.div>
          <div className="mt-8 h-[2px] w-48 overflow-hidden bg-zinc-900 sm:w-64">
            <motion.div
              className="h-full bg-[#ff0a0a]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: Math.min(count, 100) / 100 }}
              style={{ transformOrigin: 'left' }}
              transition={{ ease: 'linear', duration: 0.08 }}
            />
          </div>
          <div className="mt-3 font-mono text-[11px] tracking-[0.3em] text-zinc-400">
            {String(Math.min(count, 100)).padStart(3, '0')}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
