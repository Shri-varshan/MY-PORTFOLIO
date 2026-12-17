import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, X } from 'lucide-react';
import { EASE } from './motion-primitives';

const links = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'PROCESS', href: '#process' },
  { label: 'CAPABILITIES', href: '#expertise' },
  { label: 'TRACK RECORD', href: '#experience' },
  { label: 'DOCUMENTS', href: '#documents' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar({ onOpenDocs }: { onOpenDocs: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((element): element is Element => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(`#${entry.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-black/80 backdrop-blur-md border-b border-[#ff0a0a]/20' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10">
          {/* Psycho-style condensed brand mark + red dot */}
          <a href="#home" className="group flex flex-col items-center leading-none">
            <span className="font-display text-3xl tracking-[0.02em] text-[#ff0a0a] transition-colors duration-300 group-hover:text-white sm:text-4xl">
              VARSHAN J
            </span>
            <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-[#ff0a0a] transition-transform duration-300 group-hover:scale-150" />
          </a>

          {/* Minimal 2-line menu trigger + quick resume button */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              onClick={onOpenDocs}
              className="inline-flex items-center gap-1.5 border border-[#ff0a0a]/45 bg-black/75 px-3 py-1.5 font-mono text-[9px] tracking-[0.2em] text-zinc-200 transition-colors duration-300 hover:border-[#ff0a0a] hover:text-[#ff0a0a] sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:text-[10px] sm:tracking-[0.25em]"
            >
              <FileText size={12} className="text-[#ff0a0a]" />
              RESUME
            </button>
            <button
              aria-label="Open navigation menu"
              onClick={() => setOpen(true)}
              className="group flex h-10 w-10 flex-col items-end justify-center gap-2 transition-transform duration-300 hover:scale-105"
            >
              <span className="block h-[1.5px] w-7 bg-white transition-all duration-300 group-hover:w-8 group-hover:bg-[#ff0a0a]" />
              <span className="block h-[1.5px] w-7 bg-white transition-all duration-300 group-hover:w-5 group-hover:bg-[#ff0a0a]" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.65, ease: EASE }}
            className="psycho-silk-red fixed inset-0 z-[60] flex flex-col overflow-y-auto px-6 py-6 text-black md:px-12"
          >
            <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
              <div className="flex flex-col items-center leading-none">
                <span className="font-display text-4xl text-black">VARSHAN J</span>
                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-black" />
              </div>
              <button
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center border border-black/30 text-black transition-all duration-300 hover:rotate-90 hover:bg-black hover:text-[#ff0a0a]"
              >
                <X size={24} strokeWidth={1.6} />
              </button>
            </div>

            <ul className="mx-auto mt-10 flex w-full max-w-[1440px] flex-col">
              {links.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + index * 0.045, duration: 0.45, ease: EASE }}
                  className="border-b border-black/25"
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-5 py-2.5 sm:py-3"
                  >
                    <span className="font-mono text-[11px] tracking-[0.2em] text-black/75">
                      0{index + 1}
                    </span>
                    <span
                      className={`font-display text-5xl leading-[0.9] transition-all duration-300 group-hover:translate-x-4 group-hover:text-white sm:text-7xl ${
                        active === link.href ? 'italic text-white' : ''
                      }`}
                    >
                      {link.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mx-auto mt-8 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 pt-4">
              <button
                onClick={() => {
                  setOpen(false);
                  onOpenDocs();
                }}
                className="inline-flex items-center gap-3 bg-black px-6 py-3.5 font-mono text-xs tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white hover:text-black"
              >
                <FileText size={15} /> VIEW RESUME &amp; CERTIFICATES
              </button>
              <p className="font-mono text-[10px] tracking-[0.25em] text-black/80">
                TAMIL NADU, INDIA · B.TECH CSBS 2028
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
