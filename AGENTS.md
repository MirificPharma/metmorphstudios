# AGENTS.md

Guidance for future AI agents (and humans) working on this repo.

## What this project is

A static marketing site for METAMORPH STUDIOS, a video editing agency. There is no backend, no build tool and no database — every "contact" flow is a `wa.me` WhatsApp deep link (either hard-coded with a pre-filled message, or built client-side from the requirement form in `js/main.js`).

## Architecture

- **`index.html`** — the entire site, one file, sections in document order matching the nav (Home → Services → How It Works → Why Us → Portfolio → About → Requirement form → WhatsApp CTA → Instagram → Contact). Keep new sections in this same top-to-bottom flow so the sticky nav anchors stay meaningful.
- **`css/style.css`** — single stylesheet. Design tokens (colors, radii, fonts, easing) live in `:root` at the top; reuse them instead of hard-coding new values. Layout is plain CSS Grid/Flexbox, no framework.
- **`js/main.js`** — small, dependency-free. Handles: sticky navbar background on scroll, mobile nav toggle, `IntersectionObserver`-based scroll-reveal (`.reveal` → `.in-view`), and the requirement form's WhatsApp message builder.
- **`img/`** — the client-supplied logo (`logo-full.png`, `logo-mark.png` — background removed, otherwise unmodified) plus AI-generated cinematic placeholders (`hero-bg.png`, `portfolio-*.png`, `about-visual.png`, `og-image.png`) and favicons.

## Conventions

- All images are served through Netlify Image CDN (`/.netlify/images?url=/img/<file>&w=<width>&fm=webp`), never referenced raw, so format/size negotiation happens automatically.
- Every WhatsApp link is a direct `https://wa.me/<countrycode+number>?text=<url-encoded message>` — no JS required for the static ones (progressive enhancement); only the requirement form needs JS since its message depends on user input.
- Primary WhatsApp number used across static CTAs: `916203675462`. The second number (`916204372604`) appears only in the dedicated WhatsApp section and the contact section, per the brief.
- Animations respect `prefers-reduced-motion` (see the media query near the top of `style.css`) — any new animation should be added inside or alongside it.
- Do not redraw or recolor the uploaded logo. If it needs to sit on a dark background, place it inside a light "chip" (see `.brand-chip` / footer logo) rather than altering the artwork.

## Non-goals / things intentionally not built

- No CMS, no database, no Netlify Forms — the brief's "form" is a WhatsApp message generator, not a stored submission, so no persistence layer was added (per the project's storage guidelines, a data store is only introduced when data actually needs to persist).
- No JS framework or bundler — the site is small enough that plain HTML/CSS/JS keeps it fast and dependency-free.

## If extending this later

There is no `PLAN.md` — this project was scoped and delivered as a single complete deliverable. If it grows into something bigger (e.g. a real editor-matching backend, client accounts, a CMS-backed portfolio), treat that as a new, separate initiative rather than retrofitting this static site.
