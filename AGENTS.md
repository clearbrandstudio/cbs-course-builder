# Clear Brand Studio — Doc-to-Course Builder

World: Personal
Brand: Clear Brand Studio (JO 3D)
Live Course URL: https://clearbrandstudio.github.io/cbs-course-builder/
GitHub Repo: https://github.com/clearbrandstudio/cbs-course-builder

## Stack & Design Rules
- **Engine:** Astro 5 static site + Content Collections (`src/content/`), zero backend.
- **Design System:** Follow `cbs-training` (2026+ Daylight EdTech: `#F5F7FB` canvas, `#FFFFFF` cards, `#0F172A` ink, `#2563EB` Cobalt, `Plus Jakarta Sans` + `Inter` + `JetBrains Mono`) combined with **Hallmark Floor** (`:root` tokens only, no `transition: all`, `overflow-x: clip`, instant `:focus-visible`, `prefers-reduced-motion`, zero emojis, max <=40 words per slide).
- **Zero-Text Images Rule:** Never bake text, letters, numbers, or logos into generated images. All headlines and labels stay in HTML. Drop custom Nano Banana Pro visuals (`cover.png`, `lesson-01.png`, ...) into `source/images/<module-slug>/` to override `.svg` fallbacks automatically.

## 1-Command Workflow
1. Add or edit a training doc in `source/module-XX.md` (plain Markdown or structured YAML).
2. Run `npm run build-course` (converts `/source` -> `/src/content/`, syncs images, generates `source/<module>-image-prompts.md`, lints slide word counts, builds `dist/`).
3. Commit and push to branch `course-builder` (never push directly to `main`). GitHub Actions automatically rebuilds and publishes to GitHub Pages.

## Security & Secrets
- Never commit `.env`, API keys, tokens, or client private data. `.env` is gitignored (`.env.example` documents optional `GEMINI_API_KEY`).
