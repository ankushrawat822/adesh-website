# Adesh Rawat — Advocate website

## What this is
A static, frontend-only website for an individual advocate practising in Indore, M.P.
No backend, no database, no build step, no frameworks. Plain HTML, CSS and vanilla JS.
The only "form" sends its message to WhatsApp via a wa.me link.

## Stack
- HTML5, one CSS file (`css/styles.css`), one JS file (`js/main.js`), one config file (`js/site-config.js`).
- Google Fonts: Playfair Display (headings), Inter (body). Nothing else from a CDN.
- Must open correctly by double-clicking index.html and on any static host (Netlify, GitHub Pages, cPanel).

## Pages
- index.html — Home
- about.html — About
- practice-areas.html — all 8 practice areas as anchored sections (#criminal, #civil, #corporate, #family, #property, #consumer, #constitutional, #consultation)

## Design tokens (never invent new colours)
--navy: #101F35   (primary)
--charcoal: #242424 (secondary / body text)
--gold: #B99A5B   (accent — rules, small labels, hover states; never large fills)
--ivory: #F8F7F3  (page background)
--white: #FFFFFF
--line: rgba(16,31,53,0.12) (hairline borders)

## Hard rules
1. NEVER invent facts about Adesh Rawat. No made-up years of experience, case counts, degrees,
   universities, enrolment numbers, awards, courts, testimonials or quotes. Every personal fact lives
   in `js/site-config.js` or is marked in HTML as `[[PLACEHOLDER: description]]`.
   If a fact is missing, the section that needs it is hidden, not filled with fiction.
2. Bar Council of India rules restrict advocates from soliciting work or advertising.
   So: no "best lawyer in Indore", no success-rate or win claims, no "guaranteed results",
   no client testimonials unless the owner supplies genuine ones AND enables them in config.
   Show a disclaimer gate on first visit (see spec). Keep tone informative, not promotional.
3. It must not look AI-generated or template-made. See "Anti-template rules" in the build spec.
4. Keep it short. Home page should be roughly 6–7 screen-heights on desktop, not more.
5. Accessible: semantic landmarks, alt text, visible focus states, AA contrast, works without JS
   (except the WhatsApp send), respects prefers-reduced-motion.
6. Mobile-first. Test at 360px, 768px, 1280px, 1440px.

## Where things live
- Personal facts, phone, WhatsApp number, address, feature flags → `js/site-config.js`
- Images → `assets/images/` (see assets/images/README.md for the shot list)
- Content still needed from the owner → `CONTENT-NEEDED.md`
