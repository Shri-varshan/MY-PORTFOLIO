import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, GraduationCap, Star } from 'lucide-react';
import { CurtainReveal, EASE, Reveal, SectionHeading } from '../components/motion-primitives';
import { certifications, experience } from '../data/content';

const milestones = [
  {
    badge: '7.77 CGPA',
    title: 'R.M.K. ENGINEERING COLLEGE',
    role: 'B.TECH · COMPUTER SCIENCE & BUSINESS SYSTEMS (2024 – 2028)',
    quote:
      'Combining software engineering fundamentals with business systems strategy — bridging full-stack product execution, AI concepts, and enterprise operations.',
    points: [
      'Third-year CSBS undergraduate building real-world production software',
      'Strong focus on OOP, Data Structures, DBMS, and Full-Stack Architecture',
    ],
    visualLabel: 'CSBS · 2028',
  },
  {
    badge: 'INTERNSHIP 01',
    title: experience[0].company.toUpperCase(),
    role: `${experience[0].role.toUpperCase()} · ${experience[0].period.toUpperCase()}`,
    quote:
      'Hands-on software development inside real engineering workflows — shipping assigned modules, integrating web interfaces, and working directly with databases.',
    points: experience[0].points,
    visualLabel: 'PENTAGON · 2025',
  },
  {
    badge: 'INTERNSHIP 02',
    title: experience[1].company.toUpperCase(),
    role: `${experience[1].role.toUpperCase()} · ${experience[1].period.toUpperCase()}`,
    quote:
      'Direct exposure to business operations, client requirements, and day-to-day commercial coordination — shaping how I architect software around real teams.',
    points: experience[1].points,
    visualLabel: 'ANNAI · 2026',
  },
];

export default function ExperienceSection() {
  const [idx, setIdx] = useState(0);
  const current = milestones[idx];
  const step = (dir: -1 | 1) => setIdx((i) => (i + dir + milestones.length) % milestones.length);

  return (
    <section id="experience" className="relative bg-black py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12">
        <SectionHeading kicker="TRACK RECORD" title="EXPERIENCE & CREDENTIALS" />

        {/* Split showcase card matching Screenshot 7 */}
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Red-bordered high-contrast visual frame */}
          <CurtainReveal direction="left" className="lg:col-span-4">
            <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden border-2 border-[#ff0a0a] bg-[#0a0a0a] p-7">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,10,10,0.22),transparent_70%)]"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.25em] text-[#ff0a0a]">
                  0{idx + 1} / 0{milestones.length}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff0a0a]" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.visualLabel}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative z-10 my-auto py-8"
                >
                  <p className="text-stroke-amber font-display text-6xl uppercase leading-[0.88] sm:text-7xl">
                    {current.visualLabel}
                  </p>
                </motion.div>
              </AnimatePresence>

              <p className="relative z-10 font-mono text-[10px] tracking-[0.22em] text-zinc-400">
                VERIFIED MILESTONE · TAMIL NADU, INDIA
              </p>
            </div>
          </CurtainReveal>

          {/* Right: Dark #0f0f0f quote/detail card with red quote mark, star, prev/next arrows & dots */}
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="relative flex h-full flex-col justify-between border border-zinc-800 bg-[#0f0f0f] p-8 sm:p-12">
              <div className="flex items-center justify-between">
                <span className="font-display text-6xl leading-none text-[#ff0a0a]">“</span>
                <div className="flex items-center gap-2 font-display text-2xl text-white">
                  <span>{current.badge}</span>
                  <Star size={18} className="fill-[#ff0a0a] text-[#ff0a0a]" />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="my-8"
                >
                  <p className="text-lg font-medium leading-relaxed text-zinc-100 sm:text-xl">
                    {current.quote}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {current.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-sm text-zinc-400">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff0a0a]" />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 border-t border-zinc-800 pt-6">
                    <h3 className="font-display text-3xl uppercase leading-none text-white sm:text-4xl">
                      {current.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[10px] tracking-[0.22em] text-[#ff0a0a]">
                      {current.role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Controls: pagination dots + circular prev/next buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  {milestones.map((m, i) => (
                    <button
                      key={m.title}
                      onClick={() => setIdx(i)}
                      aria-label={`View ${m.title}`}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        idx === i ? 'w-7 bg-[#ff0a0a]' : 'w-2.5 bg-zinc-700 hover:bg-zinc-500'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => step(-1)}
                    aria-label="Previous milestone"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-black text-white transition-colors duration-300 hover:border-[#ff0a0a] hover:bg-[#ff0a0a] hover:text-black"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => step(1)}
                    aria-label="Next milestone"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-black text-white transition-colors duration-300 hover:border-[#ff0a0a] hover:bg-[#ff0a0a] hover:text-black"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Certifications Matrix */}
        <div className="mt-20">
          <Reveal>
            <h3 className="font-display text-4xl uppercase tracking-tight text-white sm:text-5xl">
              CERTIFICATIONS<span className="text-[#ff0a0a]">.</span>
            </h3>
          </Reveal>
          <div className="mt-8 grid gap-px overflow-hidden border border-zinc-800 bg-zinc-800 md:grid-cols-2">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06} y={20}>
                <div className="group flex h-full items-center justify-between gap-6 bg-[#0a0a0a] px-7 py-6 transition-colors duration-300 hover:bg-[#140404]">
                  <div className="flex items-center gap-5">
                    <span className="font-mono text-xs text-[#ff0a0a]">0{i + 1}</span>
                    <div>
                      <div className="text-sm font-medium text-white transition-colors duration-300 group-hover:text-[#ff0a0a] sm:text-base">
                        {c.title}
                      </div>
                      <div className="mt-1 font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                        {c.meta.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <GraduationCap
                    size={18}
                    strokeWidth={1.5}
                    className="shrink-0 text-zinc-600 transition-colors duration-300 group-hover:text-[#ff0a0a]"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
