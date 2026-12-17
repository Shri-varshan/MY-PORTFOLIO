import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type Variant = 'default' | 'link' | 'view';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<Variant>('default');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 450, damping: 36, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 450, damping: 36, mass: 0.35 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    document.documentElement.classList.add('cursor-none-desktop');

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = (e.target as HTMLElement)?.closest('a, button, [data-cursor]');
      if (!target) setVariant('default');
      else if (target.getAttribute('data-cursor') === 'view') setVariant('view');
      else setVariant('link');
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => {
      window.removeEventListener('mousemove', move);
      document.documentElement.classList.remove('cursor-none-desktop');
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = variant === 'default' ? 10 : variant === 'link' ? 44 : 74;

  return (
    <>
      {/* glowing crimson dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] rounded-full bg-[#ff0a0a] shadow-[0_0_10px_rgba(255,10,10,0.9)]"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: 8, height: 8, opacity: variant === 'view' ? 0 : 1 }}
        transition={{ duration: 0.18 }}
      />
      {/* trailing ring / VIEW pill */}
      <motion.div
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[99] flex items-center justify-center rounded-full border ${
          variant === 'view'
            ? 'border-[#ff0a0a] bg-[#ff0a0a] shadow-[0_0_24px_rgba(255,10,10,0.5)]'
            : variant === 'link'
            ? 'border-[#ff0a0a]/70 bg-[#ff0a0a]/10'
            : 'border-[#ff0a0a]/40'
        }`}
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: size, height: size }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      >
        {variant === 'view' && (
          <span className="font-display text-sm tracking-[0.12em] text-black">VIEW</span>
        )}
      </motion.div>
    </>
  );
}
