import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, Loader2, X, AlertCircle } from 'lucide-react';
import { EASE } from './motion-primitives';
import { documents, docUrl, type PortfolioDoc } from '../data/documents';

/**
 * Full-screen document viewer: browse resume + certificates, preview inline,
 * and download directly from `/documents/...`.
 */
export default function DocumentViewer({
  open,
  onClose,
  initialDoc = null,
}: {
  open: boolean;
  onClose: () => void;
  initialDoc?: PortfolioDoc | null;
}) {
  const [active, setActive] = useState<PortfolioDoc | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  // App can open the viewer with a specific document pre-selected (e.g. from the documents band).
  useEffect(() => {
    if (open) {
      setActive(initialDoc);
      setFailed(false);
    } else {
      setActive(null);
      setFailed(false);
    }
  }, [open, initialDoc]);

  useEffect(() => {
    if (!open) {
      setActive(null);
      setFailed(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    setFailed(false);
    if (!active) return;
    setLoading(true);
    // Probe the file so we can show a clean error for missing documents.
    fetch(docUrl(active), { method: 'HEAD' })
      .then((res) => setFailed(!res.ok))
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, [active]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-0 z-[70] flex flex-col bg-ink-950/97 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Resume and certification documents"
        >
          <div className="flex items-center justify-between border-b border-ink-800 px-6 py-5 md:px-10">
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] text-amber-400">DOCUMENTS</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-ink-100 sm:text-3xl">
                Resume &amp; Certifications<span className="text-amber-400">.</span>
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close document viewer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-600 text-ink-100 transition-all duration-300 hover:rotate-90 hover:border-amber-400 hover:text-amber-400"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col overflow-hidden px-6 py-8 md:px-10 lg:flex-row">
            {/* document list */}
            <div className={`shrink-0 space-y-2 overflow-y-auto pr-2 lg:w-96 ${active ? 'hidden lg:block' : ''}`}>
              {documents.map((doc, i) => (
                <motion.button
                  key={doc.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.05 + i * 0.05, ease: EASE }}
                  onClick={() => setActive(doc)}
                  className={`group flex w-full items-center gap-4 border px-5 py-4 text-left transition-all duration-300 ${
                    active?.id === doc.id
                      ? 'border-amber-400 bg-amber-400/10'
                      : 'border-ink-800 bg-ink-900 hover:border-ink-600'
                  }`}
                >
                  <FileText size={20} strokeWidth={1.4} className={`shrink-0 ${active?.id === doc.id ? 'text-amber-400' : 'text-ink-400 group-hover:text-amber-400'}`} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink-100">{doc.title}</span>
                    <span className="mt-0.5 block font-mono text-[10px] tracking-[0.2em] text-ink-500">
                      {doc.category} · {doc.meta.toUpperCase()}
                    </span>
                  </span>
                </motion.button>
              ))}
            </div>

            {/* preview pane */}
            <div className="mt-6 flex-1 overflow-hidden border border-ink-800 bg-ink-900 lg:mt-0 lg:ml-8">
              {!active && (
                <div className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center">
                  <FileText size={40} strokeWidth={1} className="text-ink-700" />
                  <p className="max-w-xs text-sm text-ink-400">
                    Select a document from the list to preview it here, then download it if you need a copy.
                  </p>
                </div>
              )}

              {active && (
                <div className="flex h-full flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink-800 px-6 py-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink-100">{active.title}</h3>
                      <p className="font-mono text-[10px] tracking-[0.2em] text-ink-500">{active.meta.toUpperCase()}</p>
                    </div>
                    <div className="flex flex-wrap gap-2.5 sm:gap-3">
                      <a
                        href={docUrl(active)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border border-[#ff0a0a] px-4 py-2.5 font-mono text-[11px] tracking-[0.18em] text-[#ff0a0a] transition-colors duration-300 hover:bg-[#ff0a0a] hover:text-black"
                      >
                        OPEN FULL
                      </a>
                      <a
                        href={docUrl(active)}
                        download
                        className="inline-flex items-center gap-2 bg-[#ff0a0a] px-4 py-2.5 font-mono text-[11px] font-medium tracking-[0.18em] text-black transition-colors duration-300 hover:bg-white sm:px-5"
                      >
                        <Download size={14} />
                        DOWNLOAD
                      </a>
                      <button
                        onClick={() => setActive(null)}
                        className="border border-zinc-700 px-4 py-2.5 font-mono text-[11px] tracking-[0.18em] text-zinc-300 transition-colors duration-300 hover:border-[#ff0a0a] hover:text-[#ff0a0a] lg:hidden"
                      >
                        BACK
                      </button>
                    </div>
                  </div>
                  <div className="flex-1 overflow-auto p-4">
                    {loading ? (
                      <div className="flex h-full items-center justify-center text-ink-400">
                        <Loader2 size={28} className="animate-spin" />
                      </div>
                    ) : failed ? (
                      <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                        <AlertCircle size={32} strokeWidth={1.4} className="text-amber-400" />
                        <p className="max-w-sm text-sm text-ink-300">
                          This document hasn&apos;t been uploaded yet. It will appear here as soon as the
                          file is added — reach out by email for a copy in the meantime.
                        </p>
                      </div>
                    ) : /\.(jpe?g|png|webp)$/i.test(active.storagePath) ? (
                      <div className="flex h-full min-h-[60vh] items-center justify-center bg-black p-2">
                        <img
                          key={active.id}
                          src={docUrl(active)}
                          alt={active.title}
                          className="max-h-[75vh] w-auto max-w-full border border-zinc-800 object-contain shadow-2xl"
                        />
                      </div>
                    ) : (
                      <iframe
                        key={active.id}
                        src={docUrl(active)}
                        title={`${active.title} preview`}
                        className="h-full min-h-[60vh] w-full border-0 bg-white"
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
