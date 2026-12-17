import { FileText, Download } from 'lucide-react';
import { Reveal, SectionHeading } from '../components/motion-primitives';
import { documents, docUrl } from '../data/documents';
import type { PortfolioDoc } from '../data/documents';

/** Documents band: resume + certifications with inline preview/download actions. */
export default function DocumentsBand({ onOpenDoc }: { onOpenDoc: (doc: PortfolioDoc) => void }) {
  return (
    <section id="documents" className="relative border-t border-zinc-900 bg-black py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading kicker="DOCUMENTS" title="VERIFIED PAPER TRAIL" />
          <Reveal delay={0.18}>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Preview my full resume and certification documents right here — instant access, no email
              request needed.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden border border-zinc-800 bg-zinc-800 md:grid-cols-2">
          {documents.map((doc, i) => (
            <Reveal key={doc.id} delay={i * 0.05} y={20}>
              <div className="group flex h-full items-center justify-between gap-4 bg-[#0a0a0a] px-6 py-6 transition-colors duration-300 hover:bg-[#140404]">
                <button onClick={() => onOpenDoc(doc)} className="flex min-w-0 flex-1 items-center gap-5 text-left">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#ff0a0a]/45 text-[#ff0a0a] transition-colors duration-300 group-hover:bg-[#ff0a0a] group-hover:text-black">
                    <FileText size={18} strokeWidth={1.5} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-white transition-colors duration-300 group-hover:text-[#ff0a0a] sm:text-base">
                      {doc.title}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] tracking-[0.2em] text-zinc-500">
                      {doc.category} · {doc.meta.toUpperCase()}
                    </span>
                  </span>
                </button>
                <a
                  href={docUrl(doc)}
                  download
                  aria-label={`Download ${doc.title}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-zinc-700 text-zinc-300 transition-all duration-300 hover:border-[#ff0a0a] hover:bg-[#ff0a0a] hover:text-black"
                >
                  <Download size={15} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
