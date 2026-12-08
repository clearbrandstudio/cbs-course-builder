#!/usr/bin/env node
/**
 * Clear Brand Studio — Offline Standalone Slide Deck Exporter (`npm run export-offline`)
 *
 * Converts every built `/deck/<module>/index.html` inside `dist/` into ONE completely
 * self-contained, double-clickable `.html` file inside `exports/` with:
 *   - All local CSS inlined directly into `<style>`
 *   - All slide photos & SVGs inlined as base64 data URIs (works with ZERO Wi-Fi)
 *   - Exam Portal / Home / PDF links pointed cleanly to your live GitHub Pages URL
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const DECKS_DIR = path.join(DIST_DIR, 'deck');
const EXPORTS_DIR = path.join(ROOT, 'exports');
const LIVE_BASE_URL =
  process.env.LIVE_SITE_URL || 'https://clearbrandstudio.github.io/cbs-course-builder';

const MIME_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
};

function toDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';
  const buf = fs.readFileSync(filePath);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function bundleDeck(moduleSlug) {
  const htmlPath = path.join(DECKS_DIR, moduleSlug, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    throw new Error(`Missing built deck at ${htmlPath}`);
  }

  let html = fs.readFileSync(htmlPath, 'utf8');

  // 1. Inline all local Astro stylesheets (<link rel="stylesheet" href="/_astro/...">)
  html = html.replace(
    /<link\s+[^>]*rel="stylesheet"[^>]*href="(\/[^"]+)"[^>]*\/?>/gi,
    (match, href) => {
      const cssFile = path.join(DIST_DIR, href.replace(/^\/+/, ''));
      if (!fs.existsSync(cssFile)) return match;
      const css = fs.readFileSync(cssFile, 'utf8');
      return `<style data-inlined-from="${href}">\n${css}\n</style>`;
    }
  );

  // 2. Inline all local images (<img ... src="/images/...">) as base64 data URIs
  let inlinedImages = 0;
  html = html.replace(/src="(\/images\/[^"]+)"/gi, (match, src) => {
    const imgFile = path.join(DIST_DIR, src.replace(/^\/+/, ''));
    if (!fs.existsSync(imgFile)) return match;
    inlinedImages++;
    return `src="${toDataUri(imgFile)}"`;
  });

  // 3. Rewrite internal site navigation links (Home / Exam Portal / Print PDF) to live GitHub Pages URLs
  html = html.replace(/href="(\/(?:module\/[^"]*|certificate\/|)?)"/gi, (_match, href) => {
    const clean = href === '/' ? '/' : href;
    const liveUrl = `${LIVE_BASE_URL.replace(/\/+$/, '')}${clean}`;
    return `href="${liveUrl}" target="_blank" rel="noopener"`;
  });

  // 4. Add a helpful comment header at top of the standalone file
  const banner = `<!-- Clear Brand Studio Offline Slide Deck (${moduleSlug}) — Generated ${new Date().toISOString().slice(0, 10)}. Double-click to open in any browser with zero Wi-Fi. -->\n`;
  html = banner + html;

  fs.mkdirSync(EXPORTS_DIR, { recursive: true });
  const outFile = path.join(EXPORTS_DIR, `${moduleSlug}-offline-deck.html`);
  fs.writeFileSync(outFile, html, 'utf8');

  const sizeMb = (fs.statSync(outFile).size / (1024 * 1024)).toFixed(2);
  console.log(`✓ Exported exports/${moduleSlug}-offline-deck.html (${sizeMb} MB, ${inlinedImages} images embedded)`);
  return outFile;
}

function main() {
  // Always ensure dist/ is built with root base "/" so local paths resolve cleanly
  console.log('Building fresh course decks for offline bundling...');
  execSync('npm run build-course', {
    stdio: 'inherit',
    cwd: ROOT,
    env: { ...process.env, SITE_BASE: '/' },
  });

  if (!fs.existsSync(DECKS_DIR)) {
    console.error('Error: dist/deck/ not found after build.');
    process.exit(1);
  }

  const modules = fs
    .readdirSync(DECKS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  console.log('\nBundling self-contained offline HTML decks...');
  for (const mod of modules) {
    bundleDeck(mod);
  }
  console.log('\nDone! Double-click any file inside /exports to present offline with zero Wi-Fi.');
}

main();
