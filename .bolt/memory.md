# Project memory

## Product intent & audience

- Personal portfolio/landing page for a finance professional (Neetin Ausran, per LinkedIn URL); audience: recruiters/employers.
- Rebuilt as a modern animated single-page React app: Hero, About, Experience timeline, Skills carousel, Education, Certifications, Contact/Footer. Volunteering omitted because it does not appear in the supplied profile PDF.
- Hardcoded structured profile data (`src/data/profile.js`) is the content source; LinkedIn public profile was the origin but is not scrapeable.

## Brand personality & voice

- Professional and factual; no invention or exaggeration of numbers, titles, achievements, or certifications (per `.bolt/prompt` global instruction to avoid fabrication).

## Visual design & UX direction

- Vibrant palette on dark navy/charcoal theme: purples, teals, corals, electric blues; linear-gradient hero and section dividers.
- Typography: clean sans-serif (Inter or Poppins via Google Fonts).
- Cards: 16px border radius, subtle shadows, hover lift (`translateY(-6px)`), rounded pill badges.
- Animations: GSAP hero text stagger + navbar slide-down; AOS fade/slide/zoom reveals (`duration: 800, once: true`) on section cards; Swiper autoplay/loop carousel for skills.
- Fully responsive, mobile-first; sticky navbar with smooth-scroll anchors matching section `id`s.

## Decisions, constraints & rationale

- Stack chosen per request: React (Vite) + GSAP + AOS + Swiper + CSS Modules/inline styling; components under `src/components/`, data centralized in `src/data/profile.js`.
- Supplied LinkedIn PDF is the content source of truth; user notes supersede it where newer (current role: Corporate Associate at Forvis Mazars; ACCA 12/13 cleared). Site no longer shows the outdated Financial Literacy Expert role or ACCA 11/13.
- No unverified claims added (e.g., "2+ years experience" not asserted without PDF dates).
- Nothing published or deployed without explicit user approval; deliver a change summary first.
- Build and typecheck pass; npm install shows non-blocking audit warnings (dependency security).
- No authentication flows or credentials involved in the project.

## Open questions & assumptions

- Exact job dates, "years of experience" figure, education details, and full certifications list depend on PDF contents; some were filled from the PDF but remain user-verifiable.
- Name spelling discrepancy between request ("Neetin Ausran") and assistant response ("Neeti Nausran") — confirm correct spelling.
- Whether prior site-only items (certain certifications/leadership entries) should be restored or dropped is not yet adjudicated.
- Whether a live data source (e.g., future CMS/API) might replace the hardcoded profile object is undetermined.