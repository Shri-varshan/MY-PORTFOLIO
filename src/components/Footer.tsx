import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { EASE, Reveal, useReducedMotion } from './motion-primitives';

const pages = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'PROCESS', href: '#process' },
  { label: 'CAPABILITIES', href: '#expertise' },
  { label: 'TRACK RECORD', href: '#experience' },
];

const socials = [
  { label: 'GITHUB', href: 'https://github.com/Shri-varshan', icon: Github },
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/shri-varshan-j-610038336/', icon: Linkedin },
  { label: 'EMAIL', href: 'mailto:shrivarshanjayaprakash01@gmail.com', icon: Mail },
];

/** Full-bleed crimson Psycho footer matching Screenshot 9. */
export default function Footer() {
  const [showTop, setShowTop] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="psycho-silk-red relative overflow-hidden pt-20 text-black md:pt-28">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* 3 black editorial columns matching Screenshot 9 */}
        <div className="grid gap-12 md:grid-cols-3">
          {/* (PAGES) */}
          <Reveal>
            <p className="font-display text-3xl tracking-[0.02em] text-black">(PAGES)</p>
            <ul className="mt-5 space-y-1.5">
              {pages.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    className="inline-block px-1 py-0.5 font-display text-2xl tracking-[0.02em] text-black transition-all duration-200 hover:bg-black hover:px-3 hover:text-[#ff0a0a]"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* (SOCIAL) */}
          <Reveal delay={0.08}>
            <p className="font-display text-3xl tracking-[0.02em] text-black">(SOCIAL)</p>
            <ul className="mt-5 space-y-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group inline-flex items-center gap-3 font-display text-2xl tracking-[0.02em] text-black transition-transform duration-200 hover:translate-x-2"
                  >
                    <s.icon size={18} strokeWidth={2} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* (CONTACT) */}
          <Reveal delay={0.16}>
            <p className="font-display text-3xl tracking-[0.02em] text-black">(CONTACT)</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="https://wa.me/919444468941"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 font-display text-2xl tracking-[0.02em] text-black transition-transform duration-200 hover:translate-x-2"
                >
                  <Phone size={18} strokeWidth={2} className="shrink-0" />
                  +91 94444 68941 (WHATSAPP)
                </a>
              </li>
              <li>
                <a
                  href="mailto:shrivarshanjayaprakash01@gmail.com"
                  className="inline-flex items-center gap-3 font-display text-lg tracking-[0.02em] text-black transition-transform duration-200 hover:translate-x-2 sm:text-2xl"
                >
                  <Mail size={18} strokeWidth={2} className="shrink-0" />
                  <span className="break-all">SHRIVARSHANJAYAPRAKASH01@GMAIL.COM</span>
                </a>
              </li>
              <li className="flex items-center gap-3 font-display text-xl tracking-[0.02em] text-black sm:text-2xl">
                <MapPin size={18} strokeWidth={2} className="shrink-0" />
                TAMIL NADU, INDIA
              </li>
              <li className="pt-2 font-mono text-[11px] font-semibold tracking-[0.2em] text-black/75">
                © {new Date().getFullYear()} SHRI VARSHAN J · ALL RIGHTS RESERVED
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Thick black horizontal divider */}
        <div className="mt-12 h-[4px] w-full bg-black sm:mt-16 sm:h-[5px]" />

        {/* Giant edge-to-edge black condensed wordmark */}
        <Reveal delay={0.1} y={32}>
          <div className="overflow-hidden pb-4 pt-5 sm:pt-6">
            <p className="select-none text-center font-display text-[14.5vw] uppercase leading-[0.8] tracking-[-0.025em] text-black sm:text-[15.5vw] sm:leading-[0.78]">
              SHRI VARSHAN J
            </p>
          </div>
        </Reveal>
      </div>

      {/* Back to top */}
      <motion.button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
        initial={false}
        animate={{
          opacity: showTop ? 1 : 0,
          y: showTop ? 0 : 20,
          pointerEvents: showTop ? 'auto' : 'none',
        }}
        transition={{ duration: 0.35, ease: EASE }}
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#ff0a0a]/60 bg-black text-white shadow-[0_0_20px_rgba(0,0,0,0.6)] transition-colors duration-300 hover:border-white hover:bg-[#ff0a0a] hover:text-black"
      >
        <ArrowUp size={18} />
      </motion.button>
    </footer>
  );
}
