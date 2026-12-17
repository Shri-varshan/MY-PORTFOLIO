import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { EASE, useReducedMotion } from '../components/motion-primitives';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const opacityFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="grain relative flex min-h-screen flex-col justify-end overflow-hidden bg-black pt-24"
    >
      {/* Centerpiece crimson-backlit silhouette window background (Screenshot 1) */}
      <motion.div
        aria-hidden
        style={reduced ? undefined : { scale: bgScale, y: bgY, opacity: opacityFade }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <motion.img
          src="/images/hero-window.jpg"
          alt=""
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.15, ease: EASE }}
          className="h-full w-full object-cover object-center brightness-95 contrast-125"
        />
        {/* Seamless pure #000000 edge & bottom vignettes so it melts into the page */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_75%_at_50%_38%,transparent_28%,rgba(0,0,0,0.82)_74%,#000000_98%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-black via-black/75 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/75 to-transparent" />
      </motion.div>

      {/* Foreground editorial layout matching Screenshot 1 */}
      <motion.div
        style={reduced ? undefined : { y: titleY }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-10 sm:px-10 md:pb-14"
      >
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          {/* Bottom-left: ©2026 + giant red condensed display name */}
          <div>
            <div className="overflow-hidden">
              <motion.span
                initial={reduced ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.3, ease: EASE }}
                className="block font-display text-3xl leading-none tracking-[0.02em] text-white sm:text-5xl"
              >
                ©2026
              </motion.span>
            </div>

            <h1
              className="mt-1 font-display text-[17vw] uppercase leading-[0.8] tracking-[-0.02em] text-[#ff0a0a] sm:text-[13vw] lg:text-[10.5rem]"
              aria-label="Shri Varshan J"
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduced ? { opacity: 1 } : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.38, ease: EASE }}
                >
                  SHRI VARSHAN
                </motion.span>
              </span>
            </h1>
          </div>

          {/* Bottom-right: concise white statement + scroll cue */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.55, ease: EASE }}
            className="max-w-sm lg:pb-3 lg:text-right"
          >
            <p className="text-sm font-medium leading-relaxed text-zinc-200 sm:text-base">
              I engineer full-stack systems, AI-built software using advanced AI tools, SEO-ready web
              platforms, and automotive tech built to stand out — not blend in.
            </p>
            <a
              href="#projects"
              className="group mt-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] text-[#ff0a0a] transition-colors duration-300 hover:text-white"
            >
              SCROLL TO EXPLORE
              <ArrowDown size={13} className="transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
