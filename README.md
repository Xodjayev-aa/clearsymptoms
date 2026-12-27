# ClearSymptom

**Zero-login, client-side health education, symptom-to-doctor prep guide, and medical myth-vs-fact explorer** — built with React, TypeScript, Tailwind CSS (v4), Vite, and jsPDF.

ClearSymptom bridges two audiences:

- **Patient / Everyday Care** — plain, reassuring language: what a symptom pattern commonly involves, safe at-home comfort steps, viral myths to avoid, and clear red-flag warning signs.
- **Medical Student Study Mode** — structured **OLDCARTS** history-taking prompts (Onset, Location, Duration, Character, Aggravating/Relieving factors, Timing, Severity), differential categories, and clinical red-flag reasoning for every topic.

## Features

1. **Audience Mode Toggle** (top bar, persistent across views) — Patient vs. Medical Student rendering.
2. **Symptom Explorer — 24 modules**, each with:
   - “What People Say (Common Myth)” vs. “What Clinical Evidence Says (Medical Reality)” with **Debunked Myth / Context Matters / Evidence-Backed** badges,
   - Safe At-Home Care & What to Avoid checklists,
   - High-visibility **“When to Seek Immediate Care” red-flag alert box** + “Contact a doctor soon if…” guidance,
   - Search + category + verdict filters, and student-only OLDCARTS / differentials / pearls.
3. **Doctor Visit Prep Builder** — select symptoms, duration, onset, severity (1–10 slider), triggers, what helps/worsens, medications, allergies, conditions, and questions → live structured **Doctor Visit Summary Sheet**, exportable as **Printable PDF (jsPDF)**, **Markdown**, **Text**, clipboard copy, or print. All generated locally — nothing is uploaded.
4. **Live PubMed & OpenFDA lookup** — NCBI PubMed E-Utilities (`esearch` + `esummary`) and OpenFDA Drug Label API (`api.fda.gov`), free/no-key, with **silent offline fallback** to curated references when offline or rate-limited (never fabricates live results).
5. **Mandatory medical disclaimer** — the full mandated text appears in the persistent top banner, inside every symptom card/detail, in the footer, and in every exported summary & PDF (header box + closing + footer).

> **Medical Disclaimer:** This information is for educational and visit-preparation purposes only and may be incomplete or inaccurate for your specific situation. It is NOT a medical diagnosis. Always contact a doctor, family physician, or qualified healthcare provider if your symptoms continue, feel unusual, or become worse—and seek emergency medical care immediately for severe warning signs.

## The 24 modules

Dizziness/lightheadedness · Night sweats & fatigue · Chest/rib-wall pain · Sudden severe (“worst ever”) headache · Tingling/numbness in hands · Burn first aid (butter/ice myth) · Antibiotics for viral sore throat · Nosebleed posture myth · Dehydration & oral rehydration · Fever in adults · Low back pain (bed-rest myth) · Colds & cough (“feed a fever”) · Heartburn remedies · Insomnia & melatonin · Rash & hives · Stomach flu / BRAT diet · Joint pain · Tooth pain · Vaccination fever · “Kidney detox” myths · Antibiotic resistance · Period pain · UTI symptoms · Allergy vs. cold.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest (21 tests)
npm run build    # typecheck + production build → dist/
```

## Deploy (Vercel)

This is a standard Vite SPA — no server code, no env vars needed:

```bash
npm run build
npx vercel deploy --prod   # or import the repo in the Vercel dashboard; framework preset: Vite
```

`vercel.json` is included (SPA rewrites + long-cache assets). PubMed/OpenFDA are called directly from the browser (both support CORS, no key required), so no proxy is needed.

## Tests

Vitest + Testing Library (`src/lib/clearsymptom.test.tsx`, 21 tests) verify:

- exactly 24 complete modules with all required fields,
- mandated disclaimer wording & presence in banner, App chrome, every module detail, and all exports,
- Patient vs. Student mode rendering (OLDCARTS/differentials only in Student mode),
- Doctor Visit Summary generation (text/Markdown/PDF contain disclaimer, severity, meds/allergies),
- PubMed/OpenFDA parsing and **offline/429 fallback handling** with injected mock fetch.

## Visual overhaul (2026-12-27)

- **Favicon:** custom emerald/teal medical shield + ECG pulse SVG at `public/favicon.svg`, linked in `index.html` and used as the header logo.
- **Clinical workspace UI:** warm-slate canvas (`#F8FAFC`), white cards, deep teal `#0D9488` primary, **Plus Jakarta Sans + JetBrains Mono**, sticky glassmorphic header with segmented **Patient Mode / Med Student · OLDCARTS** pill toggle.
- **Category pills** with icons (Neurological, Cardio & Chest, First Aid & Myths, General & Fatigue, Infectious & ENT), **instant search** with `/` keyboard shortcut (Esc clears), and an **interactive body-region quick selector** (Head & Neuro, Chest & Breathing, Stomach & Digestion, Skin & First Aid, Whole Body / Energy).
- **Myth Buster cards:** users guess “True or Myth?” before the verdict reveals with an animated evidence-confidence bar and direct PubMed/OpenFDA citation links (featured on the home page with a “Next myth” cycler, and full version inside every topic).
- **Live Doctor Visit Sheet drawer:** persistent split-screen panel on desktop / slide-over drawer on mobile, sharing state with the full Prep Builder — symptoms, duration, severity slider, triggers, and notes update the sheet in real time, with one-click **PDF Export** and **Copy for Doctor**.
- Tests grew to **29 Vitest tests**, covering favicon/fonts/taxonomy, Myth Buster reveal logic, region/category filtering, the `/` shortcut, and live drawer updates.

## Luxury redesign (2026-12-27, iteration 3)

- **Zero emojis:** every pictograph/symbol replaced with `lucide-react` stroke icons (Brain, HeartPulse, Activity, ShieldAlert, Stethoscope, CheckCircle2, XCircle, FileDown, Copy, Sparkles, and more) via a central icon-key map in `src/components/ModuleIcon.tsx`. A Vitest scan enforces zero pictographs in production source.
- **Dark obsidian by default** (`#090D16` canvas, `#111827` glass cards, `rgba(255,255,255,0.08)` borders, `#14B8A6` luminous teal, `#F59E0B` amber, `#F43F5E` coral-rose) with a **Light Mode toggle** in the `h-16` navbar (persisted to localStorage). Theme is token-driven (`[data-theme]` CSS variables mapped into Tailwind).
- **Spacious 2-column asymmetric workspace** (`max-w-[1400px] px-6`): 68% main column (concise hero, glassmorphic command search with `/` shortcut, 5-column Body-System cards — Head & Neuro / Cardio & Chest / Digestive / Skin & First Aid / Whole Body, featured Myth Check, category pills, spacious 2-column symptom cards with `p-6` and hover elevation) + 32% sticky **Doctor Visit Prep Sheet** (severity slider 1-10, duration pills, Export PDF / Copy Summary).
- **Polished header + slim amber safety notice** under it (`AlertTriangle` icon, full mandated disclaimer text).
- **Clinical Breakdown modal:** clicking any card opens a magazine-quality dialog with side-by-side Viral Myth vs Medical Reality, interactive Test Your Instinct reveal, Safe Home Care vs Red-Flag warning signs, OLDCARTS in student mode, and one-click Add to Doctor Visit Sheet. Esc/backdrop closes it; body scroll locks while open.
- 33 Vitest tests pass, including zero-emoji scan, theme toggle, modal open/Escape, and all prior feature tests.

## Tech notes

- State is entirely client-side React state; prep-sheet contents never leave the device except via the user's own export.
- Research lookup uses 9s abort timeouts and treats OpenFDA 404 (no match) as “no results”, not an outage.
- Design: calm clinical-editorial — off-white/slate surfaces, teal & emerald evidence pills, rose myth badges, amber/red red-flag alerts. Solid colors only.


## Prep Sheet drawer + editorial typography (2026-12-27, iteration 4)

- **Doctor Visit Prep Sheet is now on-demand**: it no longer occupies a persistent column on desktop. It is a slide-over drawer (overlay) on every screen size, opened from the header **Prep Sheet** button (with a symptom-count badge) or the mobile floating button. Adding a symptom from a card quietly updates the count and does not interrupt browsing; adding from a symptom's Clinical Breakdown opens the drawer so you land directly on your sheet.
- **Typography**: single Inter family for UI text (Linear-style: tighter -0.02em tracking at display sizes, tabular numerals via `.tnum` for counts/severity), with one Fraunces italic serif accent word in the hero headline. Plain-language microcopy throughout (e.g. "Start with a symptom", "Tell your doctor clearly").


## Clarity pass (2026-12-27, iteration 5)

Same dark luxury look, much easier to understand:

- **One way to browse**: search box + "Where do you feel it?" body-area tiles only. The duplicate category pills, verdict filters, and featured-myth section were removed. A plain result line ("Showing 6 of 24 symptoms in Head & Neuro") with a single **Show all symptoms** reset replaces the filter stack.
- **Shorter cards**: every symptom now has a one-sentence plain-English `cardSummary` on its card, a verdict-aware quote label ("Popular myth:" / "Often believed:" / "Common advice (true):"), a plain "N warning signs" footer, and simple **Add** / **Read more** actions.
- **Instant plain verdicts**: the myth check no longer hides the answer behind a guess. Verdicts read **Myth / It depends / True** with a one-line explanation, evidence-confidence bar, and PubMed/FDA sources shown immediately.
- **Plainer words everywhere**: topic sections are "Things that help at home" and "Get help right away if you notice:"; tabs are "Doctor Visit Prep" and "Search Evidence"; the sheet is "Your doctor sheet" with numbered steps ("1. Your symptoms", "2. When did it start?" ... "4. How bad is it right now?") and **Download PDF** / **Copy text** buttons.
- **Orientation**: a 3-step strip under the search explains the flow (find symptom, check myth vs evidence, take a sheet to your doctor).
