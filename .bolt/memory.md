# Project memory

## Product intent & audience

- Personal portfolio/landing page for a finance professional (Neetin Ausran, per LinkedIn URL); audience: recruiters/employers.
- Modern animated single-page React app: Hero (with portrait), About, Experience timeline, Skills carousel, Education, Certifications, Contact/Footer. Volunteering omitted (not in supplied profile PDF).
- Hardcoded structured profile data (`src/data/profile.js`) is the content source; LinkedIn public profile was the origin but is not scrapeable.
- Deployed via GitHub Pages from the repository; must work when served from the repo.

## Brand personality & voice

- Professional and factual; no invention or exaggeration of numbers, titles, achievements, or certifications (per `.bolt/prompt` global instruction to avoid fabrication).

## Visual design & UX direction

- Vibrant palette on dark navy/charcoal theme: purples, teals, corals, electric blues; linear-gradient hero and section dividers.
- Typography: clean sans-serif (Inter or Poppins via Google Fonts).
- Cards: 16px border radius, subtle shadows, hover lift (`translateY(-6px)`), rounded pill badges.
- Hero uses the user's existing portrait image (not an initials badge), with animated styling and mobile support.
- Animations: GSAP hero text stagger + navbar slide-down; AOS fade/slide/zoom reveals (`duration: 800, once: true`) on section cards; Swiper autoplay/loop carousel for skills.
- Fully responsive, mobile-first; sticky navbar with smooth-scroll anchors matching section `id`s.

## Decisions, constraints & rationale

- Stack: React (Vite) + GSAP + AOS + Swiper + CSS Modules/inline styling; components under `src/components/`, data centralized in `src/data/profile.js`.
- Deployment: GitHub Pages under `/Portfolio/` — Vite `base` set to the repo path so built asset URLs resolve (blank-page root cause was root-relative script paths). GitHub Actions workflow added for automatic Pages deployment; user must set Pages source to GitHub Actions.
- Supplied LinkedIn PDF is the content source of truth; user notes supersede it where newer (current role: Corporate Associate at Forvis Mazars; ACCA 12/13 cleared). Outdated Financial Literacy Expert role and ACCA 11/13 removed.
- No unverified claims added.
- Nothing published or deployed without explicit user approval; deliver a change summary first.
- Build passes; npm install shows non-blocking audit warnings.
- No authentication flows or credentials involved.

## Open questions & assumptions

- Exact job dates, "years of experience" figure, education details, and full certifications list remain user-verifiable from the PDF.
- Name spelling discrepancy between request ("Neetin Ausran") and assistant response ("Neeti Nausran") — confirm correct spelling.
- Whether prior site-only items (certain certifications/leadership entries) should be restored or dropped is not yet adjudicated.
- Whether a live data source (future CMS/API) might replace the hardcoded profile object is undetermined.
- Pages deployment success depends on user switching the repository's Pages source to GitHub Actions after push.