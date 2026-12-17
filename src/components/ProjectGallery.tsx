import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { ErpPreview, HealthPreview, FleetPreview, ObdPreview, MidnightPreview } from './ProjectPreviews';
import { Reveal, useReducedMotion } from './motion-primitives';

const VISUALS = { erp: ErpPreview, health: HealthPreview, fleet: FleetPreview, obd: ObdPreview };

/** Scroll-driven showcase gallery (desktop) + touch-swipe showcase strip (mobile). */
export default function ProjectGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['2%', '-70%']);

  const cards = [
    ...projects.map((p) => ({ title: p.shortName, tag: p.category, id: p.id, visual: p.visual })),
    { title: 'Midnight Cravings', tag: 'FREELANCE · RESTAURANT TECHNOLOGY', id: 'freelance', visual: 'midnight' as const },
  ];

  return (
    <>
      {/* Mobile swipeable showcase carousel */}
      <section className="relative bg-black py-12 md:hidden" aria-label="Mobile project gallery">
        <div className="px-5">
          <Reveal>
            <p className="font-display text-lg tracking-[0.06em] text-[#ff0a0a]">(SHOWCASE REEL)</p>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-4xl uppercase leading-none text-white">
                SYSTEMS IN MOTION
              </h2>
              <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-400">SWIPE →</span>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2">
          {cards.map((c, i) => {
            const Visual = c.visual === 'midnight' ? MidnightPreview : VISUALS[c.visual];
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="w-[84vw] max-w-[340px] shrink-0 snap-center border-[5px] border-[#ff0a0a] bg-black"
              >
                <div className="pointer-events-none">
                  <Visual />
                </div>
                <div className="flex items-center justify-between border-t border-[#ff0a0a]/40 bg-black px-4 py-3.5">
                  <div className="min-w-0">
                    <span className="block truncate font-mono text-[9px] tracking-[0.2em] text-[#ff0a0a]">
                      {String(i + 1).padStart(2, '0')} — {c.tag}
                    </span>
                    <h3 className="mt-1 truncate font-display text-2xl uppercase tracking-wide text-white">
                      {c.title}
                    </h3>
                  </div>
                  <ArrowUpRight size={18} className="shrink-0 text-[#ff0a0a]" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Desktop horizontal scroll-driven showcase */}
      {!reduced && (
        <section ref={sectionRef} className="relative hidden h-[200vh] bg-black md:block" aria-label="Project gallery">
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
            <div className="mx-auto mb-8 flex w-full max-w-[1440px] items-baseline justify-between px-12">
              <div>
                <p className="font-display text-xl tracking-[0.06em] text-[#ff0a0a]">(SHOWCASE REEL)</p>
                <h2 className="font-display text-6xl uppercase leading-none text-white">
                  SYSTEMS IN MOTION
                </h2>
              </div>
              <p className="font-mono text-[11px] tracking-[0.26em] text-zinc-400">
                SCROLL TO TRAVERSE →
              </p>
            </div>

            <motion.div style={{ x }} className="flex gap-8 pl-12">
              {cards.map((c, i) => {
                const Visual = c.visual === 'midnight' ? MidnightPreview : VISUALS[c.visual];
                return (
                  <a
                    key={c.id}
                    href={`#${c.id}`}
                    data-cursor="view"
                    className="group relative w-[560px] shrink-0 border-[8px] border-[#ff0a0a] bg-black transition-transform duration-500 hover:-translate-y-2"
                  >
                    <div className="pointer-events-none opacity-85 transition-opacity duration-500 group-hover:opacity-100">
                      <Visual />
                    </div>
                    <div className="flex items-center justify-between border-t border-[#ff0a0a]/40 bg-black px-6 py-5">
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.24em] text-[#ff0a0a]">
                          {String(i + 1).padStart(2, '0')} — {c.tag}
                        </span>
                        <h3 className="mt-1 font-display text-3xl uppercase tracking-wide text-white">
                          {c.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        size={22}
                        className="text-[#ff0a0a] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                      />
                    </div>
                  </a>
                );
              })}
            </motion.div>
          </div>
        </section>
      )}
    </>
  );
}
