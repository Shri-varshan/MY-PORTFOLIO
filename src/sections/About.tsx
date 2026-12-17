import { motion } from 'framer-motion';
import { GraduationCap, Car, Briefcase } from 'lucide-react';
import { CurtainReveal, EASE, Reveal, ScrollParallax, WordsReveal, useReducedMotion } from '../components/motion-primitives';
import { stats } from '../data/content';

const values = [
  { icon: Car, title: 'Automotive Technology', text: 'Vehicle diagnostics, intelligent mobility, and German engineering.' },
  { icon: Briefcase, title: 'Business Systems', text: 'Software shaped by how real businesses actually operate.' },
  { icon: GraduationCap, title: 'CSBS · Third Year', text: 'Computer Science and Business Systems at R.M.K. Engineering College.' },
];

export default function About() {
  const reduced = useReducedMotion();
  return (
    <section id="about" className="psycho-silk-red grain relative overflow-hidden py-16 text-black sm:py-24 md:py-32">
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12">
        {/* Top editorial split: (ABOUT) + eyes cutout on left, giant stacked black title on right */}
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal y={16}>
              <span className="font-display text-2xl tracking-[0.04em] text-black sm:text-3xl">
                (ABOUT)
              </span>
            </Reveal>

            {/* Torn-paper crimson eyes visual — eager loaded so mobile displays it reliably */}
            <CurtainReveal direction="left" delay={0.1} className="mt-6 sm:mt-8">
              <ScrollParallax offset={18}>
                <div className="relative overflow-hidden border-2 border-black/25 bg-[#e60000] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                  <img
                    src="/images/about-eyes.jpg"
                    alt="Shri Varshan J crimson editorial eye cutout"
                    className="block h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </ScrollParallax>
            </CurtainReveal>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-[13vw] uppercase leading-[0.85] tracking-[-0.015em] text-black sm:text-8xl lg:text-[7.5rem]">
              <WordsReveal text="A DIFFERENT KIND OF SOFTWARE ENGINEER" accentWords={['SOFTWARE']} accentClass="text-white" />
            </h2>

            <div className="mt-7 space-y-4 text-sm font-medium leading-[1.7] text-black/85 sm:mt-10 sm:space-y-5 sm:text-lg">
              <Reveal delay={0.08}>
                <p className="border-l-4 border-black pl-4 text-black sm:pl-5">
                  I am Shri Varshan J, a Computer Science and Business Systems undergraduate passionate
                  about building intelligent software systems, meaningful digital experiences, and
                  technology-driven solutions.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p>
                  My work spans full-stack application development, AI-accelerated software building
                  with advanced AI tools, technical SEO, business management systems, and automotive
                  technology — taking ideas from concept to production with real operational rigor.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  From manufacturing ERP platforms and hospital operations systems to intelligent fleet
                  coordination and OBD2 automotive diagnostics, my long-term ambition is higher studies
                  and engineering experience in Germany before building a technology-driven business in India.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Bold black condensed stats row */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t-2 border-black/25 pt-10 sm:mt-20 sm:gap-8 sm:pt-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              whileHover={reduced ? undefined : { y: -4 }}
              className="group"
            >
              <div className="font-display text-5xl leading-none text-black transition-colors duration-300 group-hover:text-white sm:text-7xl">
                {s.value}
              </div>
              <div className="mt-2 font-mono text-[10px] font-medium tracking-[0.16em] text-black/80 sm:text-[11px]">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core pillars in sleek black cards */}
        <div className="mt-12 grid gap-4 sm:mt-16 sm:gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <motion.div
                whileHover={reduced ? undefined : { y: -6 }}
                whileTap={reduced ? undefined : { scale: 0.99 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="group relative h-full border border-black bg-black p-6 text-white transition-colors duration-300 hover:border-white sm:p-8"
              >
                <v.icon size={24} strokeWidth={1.5} className="text-[#ff0a0a]" />
                <h3 className="mt-5 font-display text-2xl tracking-wide text-white sm:mt-6 sm:text-3xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{v.text}</p>
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#ff0a0a] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
