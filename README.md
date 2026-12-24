# METAMORPH STUDIOS

A modern, premium, single-page marketing website for METAMORPH STUDIOS, a video editing agency that connects clients with professional video editors matched to their project's style, complexity and budget.

## What this is

A fully static site — no build step, no backend, no database. Every "contact" action (Hire an Editor, package selection, the requirement form, the floating chat button) opens WhatsApp directly with a pre-filled message, so there is nothing to host or maintain beyond the static files themselves.

## Tech

- Plain HTML5, CSS3 and vanilla JavaScript (no framework, no bundler)
- Google Fonts: Bricolage Grotesque (display) + Inter (body)
- [Netlify Image CDN](https://docs.netlify.com/image-cdn/overview/) for on-the-fly resizing/format negotiation of all images (`/.netlify/images?url=...`)
- Brand imagery (hero background, portfolio placeholders, about visual) generated with Gemini image generation via Netlify AI Gateway

## Structure

```
index.html        Single-page site (all sections)
css/style.css      All styles (design tokens, layout, animations)
js/main.js         Mobile nav, scroll reveal, sticky navbar, WhatsApp form submission
img/               Logo (as supplied), favicons, generated visuals
netlify.toml       Static publish config + cache headers
robots.txt / sitemap.xml
```

## Running locally

No install needed. Either open `index.html` directly in a browser, or serve it with the Netlify CLI to emulate the Image CDN and headers:

```bash
netlify dev --port 8889
```

## Editing content

- WhatsApp numbers and pre-filled messages are set directly on each `<a href="https://wa.me/...">` link in `index.html`, and in the `WHATSAPP_NUMBER` constant in `js/main.js` for the requirement form.
- Portfolio images are placeholders (`img/portfolio-*.png`) — swap them for real client videos/thumbnails whenever they're ready; the layout and hover behavior stay the same.
- The uploaded logo lives at `img/logo-full.png` (full lockup, background removed) and `img/logo-mark.png` (symbol only, used for favicons). Neither has been redrawn — only the flat white background was made transparent so it sits cleanly on the dark navbar/footer chip.

## Roadmap

This is a complete, self-contained marketing site — there is no further milestone planned. If real portfolio videos, a booking backend, or an editor-matching dashboard are wanted later, those would be separate, larger additions on top of this site.
