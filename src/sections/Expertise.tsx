import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EASE, Reveal, SectionHeading, useReducedMotion } from '../components/motion-primitives';
import { skillGroups } from '../data/content';
import { ErpPreview, FleetPreview, HealthPreview, MidnightPreview, ObdPreview } from '../components/ProjectPreviews';

const PREVIEW_MAP = [ErpPreview, MidnightPreview, HealthPreview, ErpPreview, FleetPreview, MidnightPreview, ObdPreview, FleetPreview];

const DESCRIPTIONS: Record<string, string> = {
  'Programming Languages': 'Multi-paradigm engineering across Python, Java, C++, PHP, and TypeScript.',
  'Frontend Development': 'Modern, motion-driven web interfaces engineered for clarity and speed.',
  'Backend Development': 'Structured server logic, REST APIs, and clean service integrations.',
  'Databases & Backend Services': 'Relational modeling, PostgreSQL Row-Level Security, and Supabase pipelines.',
  'AI, Advanced AI Tools & ML': 'Building software faster and smarter with advanced AI tools, agentic workflows, and ML.',
  'SEO & Web Performance': 'Technical SEO, structured metadata, and high-ranking, fast-loading web experiences.',
  'Developer Tools': 'Version control, AI-assisted coding workflows, GitHub, and local server tooling.',
  'Core Concepts': 'Object-oriented architecture, data structures, and end-to-end systems thinking.',
};

/** Psycho-style (CAPABILITIES) / WHAT I DO rows matching Screenshot 6 with hover-revealed red-bordered preview + expandable skill drawer. */
export default function Expertise() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return (
    <section id="expertise" className="relative bg-black py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading kicker="CAPABILITIES" title="WHAT I DO" />
          <Reveal delay={0.18}>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Hover any discipline to preview it in action, or click to inspect the exact languages,
              frameworks, and systems behind it.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-zinc-800">
          {skillGroups.map((group, i) => {
            const open = openIdx === i;
            const hovered = hoveredIdx === i;
            const PreviewComp = PREVIEW_MAP[i % PREVIEW_MAP.length];

            return (
              <Reveal key={group.title} delay={i * 0.04} y={24}>
                <div
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="relative border-b border-zinc-800"
                >
                  <button
                    onClick={() => setOpenIdx(open ? null : i)}
                    aria-expanded={open}
                    className="group relative grid w-full items-center gap-4 py-7 text-left md:grid-cols-12 md:py-9"
                  >
                    {/* Left: giant condensed crimson title + red dot on hover/open */}
                    <div className="flex items-center gap-3 md:col-span-6 md:gap-4">
                      <span
                        className={`font-display text-3xl uppercase leading-none tracking-tight transition-colors duration-300 sm:text-5xl md:text-6xl ${
                          open || hovered ? 'text-[#ff0a0a]' : 'text-[#ff0a0a]/90 group-hover:text-white'
                        }`}
                      >
                        {group.title}
                      </span>
                      <motion.span
                        animate={{ scale: open || hovered ? 1 : 0, opacity: open || hovered ? 1 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff0a0a]"
                      />
                    </div>

                    {/* Center: hover-revealed red-bordered preview thumbnail (Screenshot 6) */}
                    <div className="relative hidden justify-center md:col-span-2 md:flex">
                      <AnimatePresence>
                        {hovered && !reduced && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.85, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.85, y: 8 }}
                            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                            className="pointer-events-none absolute -top-14 z-20 w-44 overflow-hidden border-[5px] border-[#ff0a0a] bg-black shadow-[0_18px_45px_rgba(255,10,10,0.35)]"
                          >
                            <PreviewComp />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Right: concise white copy + expand icon */}
                    <div className="flex items-center justify-between gap-6 md:col-span-4">
                      <p className="text-sm leading-relaxed text-zinc-300">
                        {DESCRIPTIONS[group.title] ?? 'Production-focused technical capabilities.'}
                      </p>
                      <motion.span
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                          open
                            ? 'border-[#ff0a0a] bg-[#ff0a0a] text-black'
                            : 'border-zinc-700 text-zinc-300 group-hover:border-[#ff0a0a] group-hover:text-[#ff0a0a]'
                        }`}
                      >
                        <Plus size={16} />
                      </motion.span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        {/* Mobile visual preview inside expanded capability */}
                        <div className="mb-4 overflow-hidden border-[5px] border-[#ff0a0a] bg-black md:hidden">
                          <PreviewComp />
                        </div>
                        <div className="flex flex-wrap gap-2.5 pb-8 pt-1">
                          {group.skills.map((skill, si) => (
                            <motion.span
                              key={skill}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.35, delay: si * 0.035, ease: EASE }}
                              className="cursor-default border border-[#ff0a0a]/40 bg-[#0d0d0d] px-4 py-2 font-mono text-xs text-white transition-all duration-300 hover:border-[#ff0a0a] hover:bg-[#ff0a0a] hover:text-black"
                            >
                              {skill}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
