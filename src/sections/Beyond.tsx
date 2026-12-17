import { Car, Code2, BrainCircuit, Rocket, Trophy, Languages, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE, Reveal, SectionHeading, useMagnetic, useReducedMotion } from '../components/motion-primitives';

const interests = [
  { icon: Car, title: 'Automotive Technology', text: 'Automobiles, German automotive engineering, vehicle diagnostics, and intelligent mobility.' },
  { icon: Code2, title: 'Software Engineering', text: 'Building scalable applications, software architectures, and useful digital systems.' },
  { icon: BrainCircuit, title: 'Advanced AI & Software', text: 'Leveraging advanced AI tools to build intelligent software, workflows, and automation.' },
  { icon: Rocket, title: 'Business, SEO & Growth', text: 'Business operations, technical SEO, search visibility, and technology-driven solutions.' },
];

const vision = [
  'Pursue higher studies in Germany',
  'Gain professional experience in German industry',
  'Work at the intersection of software engineering and automotive technology',
  'Return to India and build a technology-driven business',
];

function VisionButton() {
  const { ref, offset } = useMagnetic(0.2);
  return (
    <a
      ref={ref as React.RefObject<HTMLAnchorElement>}
      href="#contact"
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      className="group inline-flex items-center gap-3 bg-[#ff0a0a] px-8 py-4 font-mono text-xs font-medium tracking-[0.2em] text-black transition-colors duration-300 hover:bg-white"
    >
      LET&apos;S TALK ABOUT IT
      <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export default function Beyond() {
  const reduced = useReducedMotion();
  return (
    <section id="beyond" className="grain relative overflow-hidden border-t border-zinc-900 bg-black py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12">
        <SectionHeading kicker="BEYOND THE SCREEN" title="OBSESSION & DIRECTION" />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <motion.div
                whileHover={reduced ? undefined : { y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="group relative h-full overflow-hidden border border-zinc-800 bg-[#0a0a0a] p-8 transition-colors duration-300 hover:border-[#ff0a0a]"
              >
                <span className="font-mono text-xs text-zinc-600 transition-colors duration-300 group-hover:text-[#ff0a0a]">
                  0{i + 1}
                </span>
                <it.icon size={30} strokeWidth={1.4} className="mt-7 text-[#ff0a0a]" />
                <h3 className="mt-5 font-display text-3xl leading-none text-white">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{it.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* quick facts */}
        <div className="mt-10 flex flex-wrap gap-3">
          {[
            { icon: Trophy, label: 'Volleyball' },
            { icon: Languages, label: 'English · Tamil · German (A1)' },
            { icon: Car, label: 'German Automotive Engineering' },
          ].map((f, i) => (
            <Reveal key={f.label} delay={0.1 + i * 0.06} y={16}>
              <span className="inline-flex items-center gap-2.5 border border-zinc-800 bg-[#0a0a0a] px-5 py-2.5 font-mono text-xs text-zinc-200 transition-colors duration-300 hover:border-[#ff0a0a] hover:text-[#ff0a0a]">
                <f.icon size={15} className="text-[#ff0a0a]" />
                {f.label}
              </span>
            </Reveal>
          ))}
        </div>

        {/* Vision roadmap */}
        <Reveal delay={0.12} className="mt-20">
          <div className="relative overflow-hidden border-2 border-[#ff0a0a] bg-[#080808] p-10 sm:p-14">
            <div
              aria-hidden
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#ff0a0a]/15 blur-[110px]"
            />
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-[0.3em] text-[#ff0a0a]">THE ROAD AHEAD</p>
                <h3 className="mt-4 font-display text-5xl uppercase leading-[0.9] text-white sm:text-6xl">
                  A PLAN, NOT A PIPEDREAM.
                </h3>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-400">
                  Long-term goals I am actively working toward — step by step, with realistic
                  milestones rather than slogans.
                </p>
                <div className="mt-9">
                  <VisionButton />
                </div>
              </div>
              <ol className="space-y-0">
                {vision.map((v, i) => (
                  <li key={v} className="group relative flex gap-6 border-b border-zinc-800 py-5 last:border-0">
                    <span className="font-mono text-xs text-[#ff0a0a]">0{i + 1}</span>
                    <span className="text-sm leading-relaxed text-zinc-200 sm:text-base">{v}</span>
                    {!reduced && (
                      <span className="absolute bottom-0 left-0 h-px w-0 bg-[#ff0a0a] transition-all duration-700 group-hover:w-full" />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
