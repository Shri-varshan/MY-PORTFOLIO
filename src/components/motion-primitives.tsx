import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1] as const;

export const useReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Bulletproof viewport visibility hook for desktop + mobile + DevTools resize.
 * Triggers via IntersectionObserver AND bounding-rect checks on mount/scroll/resize
 * so elements inside or above the viewport NEVER stay stuck invisible.
 */
export function useRevealInView(ref: RefObject<HTMLElement | null>) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    const check = () => {
      const rect = el.getBoundingClientRect();
      // Trigger if any part of the element is visible OR already scrolled past above.
      if (rect.top <= window.innerHeight * 0.98) {
        setShown(true);
        return true;
      }
      return false;
    };

    if (check()) return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setShown(true);
            observer?.disconnect();
          }
        },
        { threshold: 0, rootMargin: '40px 0px' }
      );
      observer.observe(el);
    }

    const onScrollOrResize = () => {
      if (check()) {
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
        observer?.disconnect();
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [ref, shown]);

  return shown;
}

/** Thin crimson scroll-linked progress indicator fixed to the top edge. */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-[#ff0a0a] shadow-[0_0_12px_rgba(255,10,10,0.8)]"
    />
  );
}

/** Directional slide + fade reveal on scroll. */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  x = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useRevealInView(ref);
  const reduced = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? { opacity: 1 } : { opacity: 0.01, y, x }}
      animate={shown || reduced ? { opacity: 1, y: 0, x: 0 } : undefined}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Smooth scale + directional entrance for framed images and project cards. */
export function CurtainReveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useRevealInView(ref);
  const reduced = useReducedMotion();
  const initialOffset =
    direction === 'up'
      ? { y: 30, x: 0 }
      : direction === 'down'
      ? { y: -30, x: 0 }
      : direction === 'left'
      ? { x: -22, y: 0 }
      : { x: 22, y: 0 };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? { opacity: 1 } : { opacity: 0.01, scale: 0.96, ...initialOffset }}
      animate={shown || reduced ? { opacity: 1, scale: 1, x: 0, y: 0 } : undefined}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Scroll-driven vertical parallax wrapper (disabled on coarse touch devices). */
export function ScrollParallax({
  children,
  offset = 32,
  className = '',
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isTouch =
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduced || isTouch ? undefined : { y }}>{children}</motion.div>
    </div>
  );
}

/** Word-by-word masked reveal for giant condensed display headings. */
export function WordsReveal({
  text,
  className = '',
  delay = 0,
  accentWords = [],
  accentClass = 'text-white',
}: {
  text: string;
  className?: string;
  delay?: number;
  accentWords?: string[];
  accentClass?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRevealInView(ref);
  const reduced = useReducedMotion();
  const words = text.split(' ');
  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.06em] -mb-[0.06em] align-bottom">
          <motion.span
            aria-hidden
            className={`inline-block ${accentWords.includes(w.replace(/[.,?]/g, '')) ? accentClass : ''}`}
            initial={reduced ? { opacity: 1 } : { y: '110%', rotate: 1 }}
            animate={shown || reduced ? { y: 0, rotate: 0, opacity: 1 } : undefined}
            transition={{ duration: 0.7, delay: delay + i * 0.045, ease: EASE }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  );
}

/** Section label + giant Psycho condensed heading block. */
export function SectionHeading({
  kicker,
  title,
  accentWords = [],
  align = 'left',
  variant = 'dark',
}: {
  kicker: string;
  title: string;
  accentWords?: string[];
  align?: 'left' | 'center';
  variant?: 'dark' | 'red';
}) {
  const isRed = variant === 'red';
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      <Reveal y={16}>
        <p
          className={`font-display text-lg tracking-[0.08em] uppercase sm:text-xl ${
            isRed ? 'text-black' : 'text-[#ff0a0a]'
          }`}
        >
          ({kicker})
        </p>
      </Reveal>
      <h2
        className={`mt-2 font-display text-[12vw] uppercase leading-[0.86] tracking-[-0.01em] sm:text-7xl md:text-8xl ${
          isRed ? 'text-black' : 'text-[#ff0a0a]'
        }`}
      >
        <WordsReveal
          text={title}
          accentWords={accentWords}
          accentClass="text-white"
        />
      </h2>
    </div>
  );
}

/** Animated status pill (pulsing crimson dot). */
export function StatusDot({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 border border-[#ff0a0a]/45 bg-black/80 px-4 py-1.5 font-mono text-[10px] tracking-[0.22em] text-white uppercase">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff0a0a] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff0a0a]" />
      </span>
      {label}
    </span>
  );
}

/** Small hook: pointer position within an element, for magnetic hover effects. */
export function useMagnetic(strength = 0.25) {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      setOffset({
        x: (e.clientX - (r.left + r.width / 2)) * strength,
        y: (e.clientY - (r.top + r.height / 2)) * strength,
      });
    };
    const onLeave = () => setOffset({ x: 0, y: 0 });
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);
  return { ref, offset };
}
