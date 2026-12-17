import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { EASE, useReducedMotion } from '../components/motion-primitives';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const isTouch =
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const opacityFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-black pt-20 sm:pt-24"
    >
      {/* Centerpiece crimson-backlit portrait & window background */}
      <motion.div
        aria-hidden
        style={reduced || isTouch ? undefined : { scale: bgScale, y: bgY, opacity: opacityFade }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <motion.img
          src="/images/hero-window.jpg"
          alt=""
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.1, ease: EASE }}
          className="h-full w-full object-cover object-[58%_30%] brightness-100 contrast-115 sm:object-center"
        />
        {/* Responsive vignette: keeps face + red window clear on portrait phones while blending edges to #000000 */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_92%_68%_at_52%_36%,transparent_30%,rgba(0,0,0,0.78)_76%,#000000_98%)] sm:bg-[radial-gradient(ellipse_62%_75%_at_50%_38%,transparent_28%,rgba(0,0,0,0.82)_74%,#000000_98%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-black via-black/80 to-transparent sm:h-[36%]" />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/75 to-transparent sm:h-24" />
      </motion.div>

      {/* Foreground editorial layout */}
      <motion.div
        style={reduced || isTouch ? undefined : { y: titleY }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-8 sm:px-10 md:pb-14"
      >
        <div className="flex flex-col justify-between gap-5 sm:gap-8 lg:flex-row lg:items-end">
          {/* Bottom-left: ©2026 + giant red condensed display name */}
          <div>
            <div className="overflow-hidden">
              <motion.span
                initial={reduced ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
                className="block font-display text-2xl leading-none tracking-[0.02em] text-white sm:text-5xl"
              >
                ©2026
              </motion.span>
            </div>

            <h1
              className="mt-1 font-display text-[13.8vw] uppercase leading-[0.82] tracking-[-0.02em] text-[#ff0a0a] sm:text-[11.5vw] lg:text-[9.5rem]"
              aria-label="Shri Varshan J"
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduced ? { opacity: 1 } : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.28, ease: EASE }}
                >
                  SHRI VARSHAN J
                </motion.span>
              </span>
            </h1>
          </div>

          {/* Bottom-right: concise white statement + scroll cue */}
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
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
