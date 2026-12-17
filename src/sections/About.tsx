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
    <section id="about" className="psycho-silk-red grain relative overflow-hidden py-24 text-black md:py-32">
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Top editorial split: (ABOUT) on left + giant stacked black title on right (Screenshot 2 & 3) */}
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal y={20}>
              <span className="font-display text-2xl tracking-[0.04em] text-black sm:text-3xl">
                (ABOUT)
              </span>
            </Reveal>

            {/* Torn-paper crimson eye visual matching Screenshot 3 */}
            <CurtainReveal direction="left" delay={0.15} className="mt-8">
              <ScrollParallax offset={22}>
                <div className="relative overflow-hidden border-2 border-black/20 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                  <img
                    src="/images/about-eyes.jpg"
                    alt="Dramatic editorial crimson cutout"
                    className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
              </ScrollParallax>
            </CurtainReveal>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-[15vw] uppercase leading-[0.83] tracking-[-0.015em] text-black sm:text-8xl lg:text-[7.5rem]">
              <WordsReveal text="A DIFFERENT KIND OF SOFTWARE ENGINEER" accentWords={['SOFTWARE']} accentClass="text-white" />
            </h2>

            <div className="mt-10 space-y-5 text-base font-medium leading-[1.7] text-black/85 sm:text-lg">
              <Reveal delay={0.1}>
                <p className="border-l-4 border-black pl-5 text-black">
                  I am Shri Varshan J, a Computer Science and Business Systems undergraduate passionate
                  about building intelligent software systems, meaningful digital experiences, and
                  technology-driven solutions.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p>
                  My work spans full-stack application development, AI-accelerated software building
                  with advanced AI tools, technical SEO, business management systems, and automotive
                  technology — taking ideas from concept to production with real operational rigor.
                </p>
              </Reveal>
              <Reveal delay={0.26}>
                <p>
                  From manufacturing ERP platforms and hospital operations systems to intelligent fleet
                  coordination and OBD2 automotive diagnostics, my long-term ambition is higher studies
                  and engineering experience in Germany before building a technology-driven business in India.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Bold black condensed stats row (Screenshot 3 bottom) */}
        <div className="mt-20 grid grid-cols-2 gap-8 border-t-2 border-black/25 pt-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: EASE }}
              whileHover={reduced ? undefined : { y: -4 }}
              className="group"
            >
              <div className="font-display text-6xl leading-none text-black transition-colors duration-300 group-hover:text-white sm:text-7xl">
                {s.value}
              </div>
              <div className="mt-2 font-mono text-[11px] font-medium tracking-[0.18em] text-black/80">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core pillars in sleek black cards over the crimson canvas */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <motion.div
                whileHover={reduced ? undefined : { y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="group relative h-full border border-black bg-black p-8 text-white transition-colors duration-300 hover:border-white"
              >
                <v.icon size={26} strokeWidth={1.5} className="text-[#ff0a0a]" />
                <h3 className="mt-6 font-display text-3xl tracking-wide text-white">{v.title}</h3>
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
