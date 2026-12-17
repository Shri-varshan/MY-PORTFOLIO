# Project memory

## Product intent & audience

- Production-quality personal portfolio for Shri Varshan J — Full-Stack Developer & Creative Technologist; CS & Business Systems student (2028, 3rd year).
- Core message: engineering solutions, building digital products, exploring what's possible with technology.
- Audience: recruiters, clients, collaborators.
- Projects (honest statuses, no fabricated metrics): Sri Sarvam ERP, HealthFlow AI, Fleet Orchestrator, OBD2 Diagnostics, Midnight Cravings (freelance, ongoing, live site linked).
- Experience: Pentagon Innovations, Annai Digital Printing; five certifications. "Beyond the Screen" section covers interests and Germany/India roadmap.
- Real contact details live in contact section + footer (email, GitHub, LinkedIn).

## Brand personality & voice

- Dark editorial identity with brutalist, premium-agency energy; confident, technical, aspirational.
- Accent system shifted from amber to saturated red (see Visual design).

## Visual design & UX direction

- Vite + React (project setup; brief mentioned Next.js but stack is Vite/React), Tailwind, lucide-react icons only, `@/` alias to `src/`.
- Owner repeatedly asked for an exact clone of the Framer "Psycho" template; declined pixel-perfect copying (paid copyrighted work) — matching its visual language and the layout of an owner-provided screenshot instead.
- Current direction (from screenshot): saturated red + black editorial palette, thick red outer frame around the page, black canvas, red grid lines, dramatic lighting, large condensed display typography, oversized hero identity treatment, asymmetrical hero with stacked right-side panels, bordered brutalist cards.
- Simplified top navigation with full-screen red menu.
- Retained from earlier iterations: custom cursor (red dot + trailing ring, "VIEW" badge over projects, desktop-only), scroll-triggered reveals and staggered motion, magnetic buttons, horizontal-scrolling project gallery with click-through to case studies, expandable case studies with next-project nav, experience timeline + certifications, contact + giant footer wordmark with back-to-top.
- Custom SVG project previews (no stock photos); respect `prefers-reduced-motion`; no horizontal overflow; fully responsive.
- Loading sequence with animated wordmark + percentage counter (carried over; verify it still fits red theme).

## Decisions, constraints & rationale

- Four custom animated SVG artwork components replace project screenshots.
- `Volleyball` icon unavailable in installed lucide version — swapped for an available icon.
- Contact form posts to a Supabase edge function with a submissions table; server-side validation, success/error feedback. Keep auth/credentials in secure server config, never in client code or memory.
- Document viewer: full-screen modal via "RESUME" navbar button, mobile menu button, and Documents section (resume + five certificates); inline preview + download. Missing documents data file caused an import error — restored.
- Documents stored in a Supabase storage bucket, public read / no public write; uploads via Supabase dashboard only. No credentials or tokens in client code or memory.
- Until PDFs are uploaded, viewer shows a "not uploaded yet" message. Expected: `resume.pdf` at bucket root, certificates in `certificates/`.
- Case studies cover problem, objectives, features, stack; statuses honest.
- Components split by concern (sections, cursor, data, previews); no monolithic App.

## Open questions & assumptions

- Owner must upload resume + certificate PDFs to the Supabase `documents` bucket — pending.
- Confirm the red/black editorial approximation (vs. exact Psycho clone) is acceptable — owner has now twice asked for the exact design; expectation may need resetting again.
- 3D (React Three Fiber) not used; could be added if it adds meaningful value.