import { Compass, PenTool, Code2, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { CurtainReveal, EASE, Reveal, SectionHeading, useReducedMotion } from '../components/motion-primitives';

const steps = [
  {
    icon: Compass,
    title: 'BRIEF',
    text: 'Start by understanding real-world constraints. Every system begins with operational reality — mapping workflows, data ownership, and bottlenecks before writing a single line of code.',
    heightClass: 'lg:min-h-[430px]',
  },
  {
    icon: PenTool,
    title: 'ARCHITECT',
    text: 'Design the relational schema, role-based access rules, and clean interface hierarchy so complexity feels effortless to the operator.',
    heightClass: 'lg:min-h-[360px]',
  },
  {
    icon: Code2,
    title: 'ENGINEER',
    text: 'Build end-to-end with TypeScript, React, Python, PostgreSQL, and Supabase — prioritizing tamper-evident logic, speed, and crisp motion.',
    heightClass: 'lg:min-h-[290px]',
  },
  {
    icon: Rocket,
    title: 'SHIP',
    text: 'Test edge cases, deploy cleanly, and iterate with live feedback until the product performs under real pressure.',
    heightClass: 'lg:min-h-[220px]',
  },
];

/** Psycho-style (PROCESS) / HOW I WORK section matching Screenshot 5. */
export default function Process() {
  const reduced = useReducedMotion();

  return (
    <section id="process" className="relative overflow-hidden bg-black py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Top split: (PROCESS) + HOW I WORK on left, crimson gothic arch silhouette on right */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading kicker="PROCESS" title="HOW I WORK" />
            <div className="mt-4 flex items-center gap-4">
              <motion.span
                aria-hidden
                animate={reduced ? undefined : { scale: [1, 1.4, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2.5 w-2.5 rounded-full bg-[#ff0a0a] shadow-[0_0_12px_rgba(255,10,10,0.9)]"
              />
              <Reveal delay={0.15} y={16}>
                <p className="max-w-md text-sm leading-relaxed text-zinc-400">
                  From manufacturing ledgers to AI routing and OBD2 streams — every build follows a
                  disciplined four-stage engineering cadence.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <CurtainReveal direction="up" delay={0.1}>
              <div className="relative h-64 w-64 overflow-hidden sm:h-72 sm:w-72">
                <img
                  src="/images/process-arch.jpg"
                  alt="Crimson gothic archway silhouette"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#000000_98%)]" />
              </div>
            </CurtainReveal>
          </div>
        </div>

        {/* Cascading stair-stepped crimson cards matching Screenshot 5 */}
        <div className="mt-14 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, delay: i * 0.1, ease: EASE }}
              whileHover={reduced ? undefined : { y: -8 }}
              className={`psycho-silk-red group relative flex flex-col justify-between p-7 text-black shadow-[0_18px_50px_rgba(230,0,0,0.18)] transition-shadow duration-300 hover:shadow-[0_24px_65px_rgba(255,10,10,0.35)] ${step.heightClass}`}
            >
              <div className="flex items-center justify-between">
                <step.icon
                  size={28}
                  strokeWidth={1.8}
                  className="text-black transition-transform duration-300 group-hover:scale-110"
                />
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-black/70">
                  0{i + 1}
                </span>
              </div>

              <div className="mt-10">
                <h3 className="font-display text-4xl uppercase leading-none text-black sm:text-5xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-black/85">
                  {step.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
