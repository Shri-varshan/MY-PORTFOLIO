import { Globe, Monitor, Bike, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { CurtainReveal, EASE, Reveal, SectionHeading, StatusDot, useReducedMotion } from '../components/motion-primitives';
import { MidnightPreview } from '../components/ProjectPreviews';

const components = [
  {
    icon: Globe,
    title: 'Customer-Facing Website',
    points: ['Digital menu & online food ordering', 'Cart, checkout & payment integration', 'Order tracking, responsive UI'],
  },
  {
    icon: Monitor,
    title: 'Restaurant Billing Software',
    points: ['Digital billing & invoice management', 'Order and payment tracking', 'Restaurant operational workflows'],
  },
  {
    icon: Bike,
    title: 'Delivery Management App',
    points: ['Order assignment & delivery status', 'Restaurant–delivery coordination', 'Live delivery operations view'],
  },
];

export default function Freelance() {
  const reduced = useReducedMotion();
  return (
    <section id="freelance" className="relative border-t border-zinc-900 bg-black py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionHeading kicker="CLIENT ENGAGEMENT" title="MIDNIGHT CRAVINGS" />
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300">
                Working as a freelance developer for Midnight Cravings, a late-night restaurant, building
                an integrated digital platform that modernizes restaurant operations, online food
                ordering, billing, payments, and delivery management.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.22}>
            <div className="flex flex-col items-start gap-4">
              <StatusDot label="ONGOING ENGAGEMENT" />
              <a
                href="https://midnight-cravings-app.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 bg-[#ff0a0a] px-7 py-3.5 font-mono text-xs font-medium tracking-[0.2em] text-black transition-all duration-300 hover:bg-white"
              >
                VISIT LIVE WEBSITE
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Thick crimson framed showcase */}
        <CurtainReveal direction="up" delay={0.1} className="mt-10 sm:mt-14">
          <a
            href="https://midnight-cravings-app.vercel.app/"
            target="_blank"
            rel="noreferrer"
            data-cursor="view"
            className="group relative block overflow-hidden border-[6px] border-[#ff0a0a] bg-[#080808] sm:border-[12px]"
          >
            <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
              <MidnightPreview />
            </div>
            <span className="pointer-events-none absolute bottom-2 right-2 bg-black/90 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-[#ff0a0a] sm:bottom-4 sm:right-5 sm:px-3 sm:text-[10px] sm:tracking-[0.25em]">
              LIVE SITE · MIDNIGHT-CRAVINGS-APP.VERCEL.APP
            </span>
          </a>
        </CurtainReveal>

        {/* Three integrated system components */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {components.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <motion.div
                whileHover={reduced ? undefined : { y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="group relative h-full border border-zinc-800 bg-[#0a0a0a] p-8 transition-colors duration-300 hover:border-[#ff0a0a]"
              >
                <div className="flex items-center justify-between">
                  <c.icon size={26} strokeWidth={1.5} className="text-[#ff0a0a]" />
                  <span className="font-mono text-xs text-zinc-500">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-3xl tracking-wide text-white">{c.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-zinc-400">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff0a0a]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
