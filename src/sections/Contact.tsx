import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { EASE, Reveal, WordsReveal, useReducedMotion } from '../components/motion-primitives';

const WHATSAPP_NUMBER = '919444468941';

type Feedback = { type: 'success' | 'error'; text: string; whatsappUrl?: string } | null;

const buildWhatsAppUrl = (data: { name: string; email: string; scope: string; message: string }) => {
  const lines = [
    `Hi Shri Varshan, I'm reaching out from your portfolio.`,
    ``,
    `*Name:* ${data.name.trim()}`,
    `*Email:* ${data.email.trim()}`,
    ...(data.scope ? [`*Focus Area:* ${data.scope}`] : []),
    `*Message:* ${data.message.trim()}`,
  ];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', scope: '', message: '' });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const reduced = useReducedMotion();

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 10) e.message = 'Tell me a little more (at least 10 characters).';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSending(true);
    setFeedback(null);

    const whatsappUrl = buildWhatsAppUrl(form);

    // Best-effort backup in Supabase; WhatsApp launch never blocks on backend availability.
    try {
      const payload = {
        name: form.name,
        email: form.email,
        message: form.scope ? `[${form.scope}] ${form.message}` : form.message,
      };
      await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify(payload),
      });
    } catch {
      // Proceed to WhatsApp handoff even if Supabase logging is unreachable.
    } finally {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setFeedback({
        type: 'success',
        text: 'Ready to send on WhatsApp (+91 94444 68941). If WhatsApp did not open automatically, click the button below.',
        whatsappUrl,
      });
      setForm({ name: '', email: '', scope: '', message: '' });
      setSending(false);
    }
  };

  const underlineField = (hasError: boolean) =>
    `w-full border-b bg-transparent pb-3 pt-2 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors duration-300 focus:border-[#ff0a0a] ${
      hasError ? 'border-red-500' : 'border-zinc-700'
    }`;

  return (
    <section id="contact" className="grain relative overflow-hidden bg-black py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid items-start gap-16 lg:grid-cols-12">
          {/* Left: Giant stacked crimson headline + rotary telephone image (Screenshot 8) */}
          <div className="lg:col-span-6">
            <div className="relative">
              <h2 className="font-display text-[17vw] uppercase leading-[0.82] tracking-[-0.02em] text-[#ff0a0a] sm:text-8xl md:text-[7rem]">
                <WordsReveal text="LET'S WORK TOGETHER" />
              </h2>

              {/* Floating crimson-lit rotary phone matching Screenshot 8 */}
              <motion.div
                initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.9, rotate: -6 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
                className="pointer-events-none mt-6 hidden w-44 sm:block lg:absolute lg:right-6 lg:top-0 lg:mt-0 lg:w-52"
              >
                <img
                  src="/images/contact-phone.jpg"
                  alt="Vintage crimson rotary telephone"
                  className="h-auto w-full object-contain mix-blend-lighten"
                  loading="lazy"
                />
              </motion.div>
            </div>

            <Reveal delay={0.18}>
              <p className="mt-8 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                Whether it&apos;s a full-stack product, an AI workflow, or an ambitious engineering
                collaboration — reach out directly.
              </p>
            </Reveal>

            {/* Quick direct channels */}
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                { label: 'WHATSAPP', value: '+91 94444 68941', href: `https://wa.me/${WHATSAPP_NUMBER}` },
                { label: 'EMAIL', value: 'shrivarshanjayaprakash01@gmail.com', href: 'mailto:shrivarshanjayaprakash01@gmail.com' },
                { label: 'LINKEDIN', value: 'linkedin.com/in/shri-varshan-j', href: 'https://www.linkedin.com/in/shri-varshan-j-610038336/' },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between border border-zinc-800 bg-[#090909] px-4 py-3.5 transition-colors duration-300 hover:border-[#ff0a0a]"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[9px] tracking-[0.25em] text-[#ff0a0a]">{c.label}</div>
                    <div className="mt-1 truncate text-xs text-zinc-200">{c.value}</div>
                  </div>
                  <ArrowUpRight size={15} className="shrink-0 text-zinc-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff0a0a]" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Underline-only minimal Psycho form + full-width crimson button (Screenshot 8) */}
          <div className="lg:col-span-6">
            <Reveal delay={0.15}>
              <form onSubmit={onSubmit} noValidate className="space-y-8">
                <div>
                  <label htmlFor="c-name" className="block font-display text-lg tracking-[0.06em] text-[#ff0a0a]">
                    FULL NAME
                  </label>
                  <input
                    id="c-name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Shri Varshan / Your Name"
                    className={underlineField(Boolean(errors.name))}
                  />
                  {errors.name && <p className="mt-2 text-xs text-red-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="c-email" className="block font-display text-lg tracking-[0.06em] text-[#ff0a0a]">
                    EMAIL
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className={underlineField(Boolean(errors.email))}
                  />
                  {errors.email && <p className="mt-2 text-xs text-red-400">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="c-scope" className="block font-display text-lg tracking-[0.06em] text-[#ff0a0a]">
                    FOCUS AREA
                  </label>
                  <select
                    id="c-scope"
                    value={form.scope}
                    onChange={(e) => setForm({ ...form, scope: e.target.value })}
                    className={`${underlineField(false)} cursor-pointer bg-black`}
                  >
                    <option value="" className="bg-black text-zinc-400">Select...</option>
                    <option value="Full-Stack Application" className="bg-black text-white">Full-Stack Application</option>
                    <option value="AI-Built Software & Advanced AI Tools" className="bg-black text-white">AI-Built Software &amp; Advanced AI Tools</option>
                    <option value="SEO & Web Growth" className="bg-black text-white">SEO &amp; Web Growth</option>
                    <option value="Business ERP / Operations" className="bg-black text-white">Business ERP / Operations</option>
                    <option value="Automotive Tech / Opportunity" className="bg-black text-white">Automotive Tech / Opportunity</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block font-display text-lg tracking-[0.06em] text-[#ff0a0a]">
                    MESSAGE
                  </label>
                  <textarea
                    id="c-msg"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or opportunity..."
                    className={`${underlineField(Boolean(errors.message))} resize-none`}
                  />
                  {errors.message && <p className="mt-2 text-xs text-red-400">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-3 bg-[#ff0a0a] py-4 font-display text-xl tracking-[0.12em] text-black transition-all duration-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> PREPARING WHATSAPP
                    </>
                  ) : (
                    <>
                      <MessageCircle size={18} /> SEND VIA WHATSAPP
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {feedback && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`space-y-3 border px-5 py-4 text-sm ${
                        feedback.type === 'success'
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                          : 'border-[#ff0a0a]/60 bg-[#ff0a0a]/10 text-red-300'
                      }`}
                      role="status"
                    >
                      <div className="flex items-start gap-3">
                        {feedback.type === 'success' ? (
                          <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                        ) : (
                          <X size={17} className="mt-0.5 shrink-0" />
                        )}
                        <span>{feedback.text}</span>
                      </div>
                      {feedback.whatsappUrl && (
                        <a
                          href={feedback.whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 bg-[#ff0a0a] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.2em] text-black transition-colors duration-300 hover:bg-white"
                        >
                          <MessageCircle size={14} /> OPEN IN WHATSAPP
                        </a>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
