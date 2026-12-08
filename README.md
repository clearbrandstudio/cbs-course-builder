# Clear Brand Studio — Doc-to-Course Builder

**Live Course Site:** https://clearbrandstudio.github.io/cbs-course-builder/  
**Direct Zoom / Google Meet Presenter Mode (Module 1, Lesson 1):** https://clearbrandstudio.github.io/cbs-course-builder/lesson/module-01/lesson-01-profit-center-positioning/?presenter=1

Drop a Markdown training document into `source/`, run one command, and get a fast, interactive, designer-grade course website (reading slides, quizzes with instant feedback, progress tracking, full-screen 16:9 Presenter Mode, clean PDF export, and a printable completion certificate).

---

## Quick Start

```bash
npm install
npm run build-course   # Converts /source/*.md -> /src/content/ + builds static site
npm run export-offline # Bundles double-click offline HTML slide decks into /exports/
npm run dev            # Preview locally at http://localhost:4321
```

## Publish Updates Live (GitHub Pages Auto-Deploy)

Every push to branch `course-builder` automatically runs `npm run build-course` in GitHub Actions and updates the live site in ~30 seconds:

```bash
npm run build-course
git add -A
git commit -m "content: add module-03"
git push origin course-builder
```

---

## How to Add a New Module (3 Steps)

### 1. Drop a Markdown file into `/source`

Name your file `source/module-02.md` (or `module-03.md`, etc.).

You can write **plain Markdown** — no special code needed:

```markdown
---
title: "Client Onboarding & Retainer Operations"
subtitle: "Clear Brand Studio — Module 2"
audience: "Graduate AI Growth Operators managing monthly clients"
summary: "How to run smooth kickoffs, Fact-Sheet lock-ins, and weekly retainer handoffs."
---

# Client Onboarding & Retainer Operations

## Kickoff Call & Fact-Sheet Lock

### Goal
Collect every price, policy, and brand rule in 30 minutes so Week 1 has zero guessing.

### Key Steps
- Send the 1-page Fact-Sheet intake form 24 hours before kickoff.
- Record the call with permission and run Gear 1 extraction right after.
- Mark every unanswered question as [ASK CLIENT].

### Example
Client says "delivery is fast" -> you ask "exact hours, areas, and courier?" before writing a single post.

### Activity
- Draft a 5-question Fact-Sheet checklist for a local clinic or bakery.
- Create the 4-folder Google Drive tree and test folder 03 in Incognito.

### Quiz
Q1: When should you send the Fact-Sheet intake form?
- [ ] After publishing the first week of posts
- [x] 24 hours before the kickoff call
- [ ] Only if the client asks for one
> Explanation: Collecting raw facts ahead of kickoff prevents guessing and saves call time.

### Takeaways
- Lock client facts before drafting starts.
- Flag every missing detail as [ASK CLIENT].
```

*(For advanced interactive labs like X-Ray Audits, Flip-Cards, QA Scorecards, or Sprint Timers, see the structured YAML format used in `source/module-01.md`.)*

### 2. (Optional) Add Zero-Text Images (Nano Banana Pro / Google Flow)

When you run `npm run build-course`, the builder automatically creates a ready-to-paste **Nano Banana Pro Prompt Sheet** at:

```text
source/module-02-image-prompts.md
```

1. Copy any prompt into Google Flow / Nano Banana Pro (every prompt enforces **zero text / zero letters** so headlines stay editable in HTML with zero typos).
2. Drop your exported images into `source/images/module-02/` using these exact filenames:
   - `cover.png` (module card & header cover)
   - `lesson-01.png`, `lesson-02.png`, ... (matching each lesson order)
   - `.png`, `.webp`, or `.jpg` all work.
3. Missing images are handled gracefully — the slide simply renders cleanly without empty boxes.

*(Optional headless API hook: copy `.env.example` to `.env`, add your `GEMINI_API_KEY`, and run `npm run build-course -- --images`. Never commit `.env`.)*

### 3. Run One Command to Convert & Rebuild

```bash
npm run build-course
```

That single command:
1. Converts every `source/*.md` file into validated Astro content collections under `src/content/modules/` and `src/content/lessons/`.
2. Copies any images from `source/images/<module>/` into `public/images/<module>/`.
3. Generates/updates `source/<module>-image-prompts.md` for Nano Banana Pro.
4. Lints every slide headline + lead against the **<= 40 words** guideline.
5. Rebuilds the static site into `dist/` ready for Cloudflare Pages, Netlify, or Vercel.

---

## Features Built In

- **Course Home (`/`):** Auto-switches "Start Course" to "Continue where you left off" using `localStorage`.
- **Module Overview (`/module/module-01/`):** Lesson checklist, persistent progress bar, and one-click **Print / Save PDF** handbook button.
- **Interactive Lesson Deck (`/lesson/.../`):** Slide-by-slide flow with `Prev`/`Next`, `←`/`→` arrow keys, copy-ready prompt blocks, interactive CBS training labs, and a 3-question quiz with instant feedback.
- **16:9 Presenter Mode:** Click **Presenter 16:9** (or press `P`) on any lesson for full-screen Google Meet / Zoom presenting (`←`/`→`/`Space` to advance, `Esc` to exit).
- **Clean Print / PDF Export:** Click **Export PDF** on any module to print a clean, paginated study handbook.
- **Completion Certificate (`/certificate/`):** Auto-tracks completed lessons, lets trainees enter their name, stamps the date, and exports cleanly to landscape PDF.

---

## Project Structure

- `source/` — Your training docs (`module-01.md`, `module-02.md`) and drop-in `images/`
- `scripts/build-course.mjs` — The 1-command converter + word-count linter + image sync
- `src/content/` — Auto-generated Astro Content Collections (do not hand-edit; edit `source/` instead)
- `src/styles/` — CBS 2026+ Daylight EdTech tokens, fluid layout, 16:9 presenter, and `@media print` CSS
- `src/components/` — SlideDeck, QuizBlock, Interactive Labs, ProgressBar, Lucide Icons
- `src/pages/` — Course Home, Module Overview, Module Print View, Lesson Deck, Certificate
