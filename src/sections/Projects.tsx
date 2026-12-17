import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CircleCheck, CircleDashed } from 'lucide-react';
import { CurtainReveal, EASE, Reveal, SectionHeading, useReducedMotion } from '../components/motion-primitives';
import { nextProjectOf, projects, type Project } from '../data/projects';
import { ErpPreview, HealthPreview, FleetPreview, ObdPreview } from '../components/ProjectPreviews';

const VISUALS = { erp: ErpPreview, health: HealthPreview, fleet: FleetPreview, obd: ObdPreview };

function StatusBadge({ status }: { status: Project['status'] }) {
  const done = status === 'COMPLETED';
  return (
    <span
      className={`inline-flex items-center gap-2 border px-3 py-1 font-mono text-[10px] tracking-[0.2em] ${
        done ? 'border-white/35 text-white' : 'border-[#ff0a0a]/60 text-[#ff0a0a]'
      }`}
    >
      {done ? <CircleCheck size={12} /> : <CircleDashed size={12} />}
      {status}
    </span>
  );
}

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const [caseOpen, setCaseOpen] = useState(false);
  const reduced = useReducedMotion();
  const Visual = VISUALS[project.visual];

  return (
    <article id={project.id} className="border-b border-zinc-800/80 py-10 first:border-t md:py-14">
      <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12">
        {/* Thick crimson-bordered showcase card */}
        <CurtainReveal direction={flip ? 'right' : 'left'} className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
          <div className="relative flex items-center gap-4">
            <motion.a
              href={`#${project.id}`}
              onClick={(e) => {
                e.preventDefault();
                setCaseOpen((o) => !o);
              }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
              data-cursor="view"
              aria-label={`${project.shortName} — toggle case study`}
              className="group relative block flex-1 overflow-hidden border-[6px] border-[#ff0a0a] bg-[#080808] p-3 shadow-[0_16px_45px_rgba(255,10,10,0.16)] sm:border-[12px] sm:p-6"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_35%,rgba(255,10,10,0.28),transparent_65%)]"
              />
              <motion.div
                whileHover={reduced ? undefined : { rotate: -2.5, scale: 1.03, y: -6 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="relative overflow-hidden border border-zinc-700/80 bg-black shadow-2xl"
              >
                <Visual />
              </motion.div>

              <div className="absolute inset-0 hidden items-center justify-center bg-black/75 opacity-0 backdrop-blur-[2px] transition-opacity duration-400 group-hover:opacity-100 md:flex">
                <span className="border-2 border-[#ff0a0a] bg-black px-6 py-3 font-display text-xl tracking-[0.12em] text-[#ff0a0a]">
                  {caseOpen ? 'CLOSE CASE STUDY' : 'OPEN CASE STUDY'}
                </span>
              </div>
            </motion.a>

            <span className="hidden h-3 w-3 shrink-0 rounded-full bg-[#ff0a0a] shadow-[0_0_12px_rgba(255,10,10,0.9)] xl:block" />
          </div>
        </CurtainReveal>

        {/* Project editorial metadata */}
        <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
          <Reveal>
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <span className="text-stroke-amber font-display text-6xl leading-none sm:text-8xl">
                {project.index}
              </span>
              <StatusBadge status={project.status} />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-4 font-mono text-[10px] tracking-[0.24em] text-[#ff0a0a] sm:mt-5 sm:tracking-[0.28em]">
              {project.category}
            </p>
            <h3 className="mt-2 font-display text-3xl uppercase leading-[0.92] tracking-tight text-white sm:text-5xl">
              {project.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:mt-4 sm:text-base">{project.description}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-[11px] text-zinc-300 transition-colors duration-300 hover:border-[#ff0a0a] hover:text-[#ff0a0a] sm:py-1.5"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <button
              onClick={() => setCaseOpen((o) => !o)}
              className="group mt-6 inline-flex w-full items-center justify-center gap-3 bg-[#ff0a0a] px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.22em] text-black transition-colors duration-300 hover:bg-white sm:mt-8 sm:w-auto sm:justify-start"
            >
              {caseOpen ? 'HIDE DETAILS' : 'READ CASE STUDY'}
              <motion.span animate={{ rotate: caseOpen ? 180 : 0 }} transition={{ duration: 0.35, ease: EASE }}>
                <ArrowDown size={15} />
              </motion.span>
            </button>
          </Reveal>
        </div>
      </div>

      {/* Expandable Case Study Drawer */}
      <AnimatePresence initial={false}>
        {caseOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="mt-8 border-2 border-[#ff0a0a]/60 bg-[#0a0a0a] p-5 sm:mt-12 sm:p-12">
              <div className="grid gap-8 md:grid-cols-2 md:gap-10">
                <div>
                  <h4 className="font-mono text-xs tracking-[0.3em] text-[#ff0a0a]">THE PROBLEM</h4>
                  <p className="mt-3 text-sm leading-[1.8] text-zinc-300 sm:mt-4">{project.problem}</p>
                  <h4 className="mt-8 font-mono text-xs tracking-[0.3em] text-[#ff0a0a] sm:mt-10">OBJECTIVES</h4>
                  <ul className="mt-3 space-y-2.5 sm:mt-4">
                    {project.objectives.map((o) => (
                      <li key={o} className="flex gap-3 text-sm text-zinc-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff0a0a]" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-xs tracking-[0.3em] text-[#ff0a0a]">KEY FEATURES</h4>
                  <ul className="mt-3 space-y-2.5 sm:mt-4">
                    {project.features.map((f) => (
                      <li key={f} className="flex gap-3 text-sm text-zinc-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff0a0a]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 border-t border-zinc-800 pt-5 sm:mt-10 sm:pt-6">
                    <h4 className="font-mono text-xs tracking-[0.3em] text-zinc-400">TECHNOLOGY STACK</h4>
                    <p className="mt-2 font-display text-xl text-white sm:mt-3 sm:text-2xl">{project.stack.join(' · ')}</p>
                  </div>
                </div>
              </div>
              <a
                href={`#${nextProjectOf(project.id).id}`}
                className="group mt-8 inline-flex w-full items-center justify-center gap-3 border border-[#ff0a0a] px-6 py-3 font-mono text-xs tracking-[0.22em] text-[#ff0a0a] transition-all duration-300 hover:bg-[#ff0a0a] hover:text-black sm:mt-10 sm:w-auto"
              >
                NEXT PROJECT · {nextProjectOf(project.id).shortName.toUpperCase()}
                <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative bg-black py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading kicker="PROJECTS" title="SELECTED WORK" />
          <Reveal delay={0.14}>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Four builds spanning intelligent mobility, automotive diagnostics, healthcare
              operations, and enterprise ERP. Tap any project to inspect its case study.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 sm:mt-10">
          {projects.map((p, i) => (
            <ProjectRow key={p.id} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
