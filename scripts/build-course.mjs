#!/usr/bin/env node
/**
 * Clear Brand Studio — Doc-to-Course Builder Converter (`npm run build-course`)
 *
 * Converts every Markdown training doc in `/source/*.md` into validated Astro
 * Content Collections (`src/content/modules/` and `src/content/lessons/`),
 * syncs drop-in images from `/source/images/<module-slug>/` into
 * `/public/images/<module-slug>/`, outputs a ready-to-paste Nano Banana Pro
 * prompt sheet (`source/<module-slug>-image-prompts.md`), lints every slide
 * against the <=40-word limit, and rebuilds the Astro static site.
 *
 * Supports TWO input formats automatically:
 *   1. Structured Course Markdown (frontmatter + `## Lesson N:` + `<!-- slide -->` / `### Quiz` / `### Takeaways`)
 *   2. Plain Raw Markdown Doc (`# Title` + `## Sections` — automatically chunked into 5–10 min lessons,
 *      <=40-word slides, examples, activities, 3-question quizzes, and key takeaways!)
 *
 * Flags:
 *   --no-build   Convert content & sync images only (skip `astro build`)
 *   --images     Optional: call Gemini API (requires GEMINI_API_KEY in .env) for missing images
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import YAML from 'yaml';

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, 'source');
const SOURCE_IMAGES_DIR = path.join(SOURCE_DIR, 'images');
const PUBLIC_IMAGES_DIR = path.join(ROOT, 'public', 'images');
const CONTENT_MODULES_DIR = path.join(ROOT, 'src', 'content', 'modules');
const CONTENT_LESSONS_DIR = path.join(ROOT, 'src', 'content', 'lessons');

const args = new Set(process.argv.slice(2));
const SKIP_BUILD = args.has('--no-build');
const GEN_IMAGES = args.has('--images');

const MAX_SLIDE_WORDS = 40;

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function cleanDir(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
  fs.mkdirSync(dir, { recursive: true });
}

function slugify(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function countWords(text) {
  if (!text) return 0;
  return text
    .replace(/[`*_#>\[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    return { meta: {}, body: raw };
  }
  const meta = YAML.parse(match[1]) || {};
  return { meta, body: match[2] };
}

function loadEnv() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

function findImage(moduleSlug, baseName) {
  if (!baseName) return null;
  // Support direct public paths like "/images/brand/jo-ed/joed-cover-alpha.png"
  if (baseName.startsWith('/images/')) {
    const abs = path.join(ROOT, 'public', baseName.replace(/^\/+/, ''));
    return fs.existsSync(abs) ? baseName : null;
  }
  const exts = ['.png', '.webp', '.jpg', '.jpeg', '.svg'];
  const srcFolder = path.join(SOURCE_IMAGES_DIR, moduleSlug);
  const pubFolder = path.join(PUBLIC_IMAGES_DIR, moduleSlug);

  for (const ext of exts) {
    const srcCandidate = path.join(srcFolder, `${baseName}${ext}`);
    if (fs.existsSync(srcCandidate)) {
      ensureDir(pubFolder);
      const dest = path.join(pubFolder, `${baseName}${ext}`);
      fs.copyFileSync(srcCandidate, dest);
      return `/images/${moduleSlug}/${baseName}${ext}`;
    }
  }

  for (const ext of exts) {
    const pubCandidate = path.join(pubFolder, `${baseName}${ext}`);
    if (fs.existsSync(pubCandidate)) {
      return `/images/${moduleSlug}/${baseName}${ext}`;
    }
  }

  // Also check shared brand kit folder public/images/brand/jo-ed/
  const brandFolder = path.join(PUBLIC_IMAGES_DIR, 'brand', 'jo-ed');
  for (const ext of exts) {
    const brandCandidate = path.join(brandFolder, `${baseName}${ext}`);
    if (fs.existsSync(brandCandidate)) {
      return `/images/brand/jo-ed/${baseName}${ext}`;
    }
  }

  return null;
}

function parseMarkdownTable(block) {
  const lines = block
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|') && l.endsWith('|'));
  if (lines.length < 2) return null;
  const parseRow = (line) =>
    line
      .slice(1, -1)
      .split('|')
      .map((cell) => cell.trim().replace(/\*\*/g, ''));
  const headers = parseRow(lines[0]);
  const rows = lines.slice(2).map(parseRow);
  return { headers, rows };
}

function trimToMaxWords(text, limit = MAX_SLIDE_WORDS) {
  const clean = text.replace(/\s+/g, ' ').trim();
  const words = clean.split(' ');
  if (words.length <= limit) return clean;
  return `${words.slice(0, limit - 1).join(' ')}...`;
}

/**
 * Parse a structured course markdown file (contains `## Lesson ` sections with YAML slide blocks)
 * OR auto-convert a plain raw Markdown training doc into full lesson objects.
 */
function parseStructuredModule(fileName, raw) {
  const { meta, body } = parseFrontmatter(raw);
  const baseSlug = slugify(meta.slug || path.basename(fileName, '.md'));
  const orderMatch = baseSlug.match(/(\d+)/);
  const order = Number(meta.order || (orderMatch ? parseInt(orderMatch[1], 10) : 1));

  // Mode 1: Structured lessons declared cleanly inside YAML/Markdown with `:::lesson` blocks
  const hasStructuredLessons = Array.isArray(meta.lessons) && meta.lessons.length > 0;
  if (hasStructuredLessons) {
    const lessons = meta.lessons.map((lesson, idx) => {
      const lessonOrder = Number(lesson.order || idx + 1);
      const lessonSlug =
        lesson.lessonSlug ||
        `lesson-${String(lessonOrder).padStart(2, '0')}-${slugify(lesson.title)}`;
      const heroBase = `lesson-${String(lessonOrder).padStart(2, '0')}`;
      const heroImage = findImage(baseSlug, heroBase);

      const slides = (lesson.slides || []).map((slide, sIdx) => {
        const slideObj = {
          id: slide.id || `slide-${sIdx + 1}`,
          kind: slide.kind || 'concept',
          ...(slide.theme ? { theme: slide.theme } : {}),
          ...(slide.kicker ? { kicker: slide.kicker } : {}),
          headline: slide.headline,
          ...(slide.lead ? { lead: slide.lead } : {}),
          ...(slide.bullets ? { bullets: slide.bullets } : {}),
          ...(slide.steps ? { steps: slide.steps } : {}),
          ...(slide.table ? { table: slide.table } : {}),
          ...(slide.callout ? { callout: slide.callout } : {}),
          ...(slide.codeBlock ? { codeBlock: slide.codeBlock } : {}),
          ...(slide.labConfig ? { labConfig: slide.labConfig } : {}),
        };

        // Attach matched hero image OR per-slide storytelling image when file exists
        const resolvedImg = slide.imageFile
          ? findImage(baseSlug, slide.imageFile)
          : slide.attachHeroImage
            ? heroImage
            : null;
        if (resolvedImg) {
          slideObj.image = {
            src: resolvedImg,
            alt: slide.imageAlt || lesson.heroAlt || `${slide.headline} editorial photograph`,
            ...(slide.imageCaption ? { caption: slide.imageCaption } : {}),
            ...(slide.imageBadge ? { badge: slide.imageBadge } : {}),
          };
        }
        return slideObj;
      });

      return {
        moduleSlug: baseSlug,
        lessonSlug,
        order: lessonOrder,
        title: lesson.title,
        durationMinutes: Number(lesson.durationMinutes || 7),
        learningGoal: lesson.learningGoal,
        ...(heroImage ? { heroImage, heroAlt: lesson.heroAlt || `${lesson.title} visual` } : {}),
        slides,
        quiz: lesson.quiz,
        takeaways: lesson.takeaways,
      };
    });

    const coverImage = meta.coverImage
      ? findImage(baseSlug, meta.coverImage) || findImage(baseSlug, 'cover')
      : findImage(baseSlug, 'cover');
    const estimatedMinutes = lessons.reduce((acc, l) => acc + l.durationMinutes, 0);

    return {
      moduleMeta: {
        slug: baseSlug,
        order,
        title: meta.title || `Module ${order}`,
        subtitle: meta.subtitle || 'Clear Brand Studio Training Module',
        audience: meta.audience || 'AI Growth Operators and freelancers',
        summary: meta.summary || 'Practical, human-checked training module.',
        outcomes: meta.outcomes || lessons.slice(0, 4).map((l) => l.learningGoal),
        estimatedMinutes,
        lessonCount: lessons.length,
        ...(coverImage ? { coverImage, coverAlt: meta.coverAlt || `${meta.title} cover` } : {}),
        sourceFile: `source/${fileName}`,
        updatedAt: meta.updatedAt || new Date().toISOString().slice(0, 10),
      },
      lessons,
    };
  }

  // Mode 2: Plain Raw Markdown Training Doc (drop any .md file with # Title and ## Sections!)
  return parsePlainMarkdownModule(fileName, baseSlug, order, meta, body);
}

function parsePlainMarkdownModule(fileName, baseSlug, order, meta, body) {
  const h1Match = body.match(/^#\s+(.+)$/m);
  const moduleTitle = meta.title || (h1Match ? h1Match[1].trim() : `Module ${order}`);

  // Split by ## headings (each ## becomes a 5–10 min lesson)
  const rawSections = body
    .split(/\r?\n(?=##\s+)/)
    .map((s) => s.trim())
    .filter((s) => s.startsWith('## '));

  const sections =
    rawSections.length > 0
      ? rawSections
      : [`## ${moduleTitle}\n\n${body.replace(/^#\s+.+$/m, '').trim()}`];

  const lessons = sections.map((sec, idx) => {
    const lessonOrder = idx + 1;
    const lines = sec.split(/\r?\n/);
    const heading = lines[0].replace(/^##\s+/, '').trim();
    const rest = lines.slice(1).join('\n').trim();
    const lessonSlug = `lesson-${String(lessonOrder).padStart(2, '0')}-${slugify(heading)}`;
    const heroImage = findImage(baseSlug, `lesson-${String(lessonOrder).padStart(2, '0')}`);

    // Extract special sub-blocks (### Goal, ### Example, ### Activity, ### Quiz, ### Takeaways)
    const normalizedRest = rest.startsWith('### ') ? `\n${rest}` : rest;
    const subParts = normalizedRest.split(/\r?\n(?=###\s+)/);
    const introBlock = (subParts[0] || '').trim();
    const subMap = new Map();
    const generalSubs = [];

    for (const part of subParts.slice(1)) {
      const pLines = part.split(/\r?\n/);
      const subTitle = pLines[0].replace(/^###\s+/, '').trim();
      const subBody = pLines.slice(1).join('\n').trim();
      const key = subTitle.toLowerCase();
      if (key.includes('goal')) subMap.set('goal', subBody);
      else if (key.includes('example')) subMap.set('example', { title: subTitle, body: subBody });
      else if (key.includes('activity') || key.includes('exercise') || key.includes('drill'))
        subMap.set('activity', { title: subTitle, body: subBody });
      else if (key.includes('quiz')) subMap.set('quiz', subBody);
      else if (key.includes('takeaway')) subMap.set('takeaways', subBody);
      else generalSubs.push({ title: subTitle, body: subBody });
    }

    const extractBullets = (txt) =>
      txt
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => /^([-*]|\d+\.)\s+/.test(l))
        .map((l) => l.replace(/^([-*]|\d+\.)\s+/, '').replace(/\*\*/g, '').trim());

    const extractParagraphs = (txt) =>
      txt
        .replace(/```[\s\S]*?```/g, '')
        .split(/\r?\n\r?\n/)
        .map((p) => p.trim())
        .filter((p) => p && !p.startsWith('|') && !/^([-*]|\d+\.)\s+/.test(p));

    const extractCodeBlock = (txt) => {
      const m = txt.match(/```(\w*)\r?\n([\s\S]*?)```/);
      return m ? { language: m[1] || 'text', code: m[2].trim(), copyable: true } : null;
    };

    const introParas = extractParagraphs(introBlock);
    const learningGoal =
      subMap.get('goal')?.replace(/\s+/g, ' ').trim() ||
      trimToMaxWords(introParas[0] || `Apply ${heading} with verified client facts and clean execution.`, 26);

    const slides = [];

    // Slide 1: Learning Goal + optional hero visual
    slides.push({
      id: 'slide-1-goal',
      kind: 'goal',
      kicker: `Lesson ${lessonOrder} focus`,
      headline: heading,
      lead: trimToMaxWords(learningGoal, 34),
      ...(heroImage
        ? {
            image: {
              src: heroImage,
              alt: `${heading} visual illustration`,
              badge: `${Math.max(5, Math.min(10, 5 + generalSubs.length))} min`,
            },
          }
        : {}),
    });

    // Intro bullets / table if present
    const introBullets = extractBullets(introBlock);
    const introTable = parseMarkdownTable(introBlock);
    if (introBullets.length > 0 || introTable) {
      slides.push({
        id: 'slide-2-key-points',
        kind: introTable ? 'table' : 'concept',
        kicker: 'Key points',
        headline: `Core rules for ${heading}`,
        ...(introBullets.length > 0 ? { bullets: introBullets.slice(0, 4).map((b) => trimToMaxWords(b, 16)) } : {}),
        ...(introTable ? { table: introTable } : {}),
      });
    }

    // Subsections -> individual <=40-word slides
    generalSubs.forEach((sub, sIdx) => {
      const bullets = extractBullets(sub.body);
      const table = parseMarkdownTable(sub.body);
      const codeBlock = extractCodeBlock(sub.body);
      const paras = extractParagraphs(sub.body);
      slides.push({
        id: `slide-sub-${sIdx + 1}`,
        kind: codeBlock ? 'prompt' : table ? 'table' : bullets.length >= 3 ? 'steps' : 'concept',
        kicker: `Step ${sIdx + 1}`,
        headline: sub.title,
        ...(paras[0] ? { lead: trimToMaxWords(paras[0], 34) } : {}),
        ...(bullets.length > 0 && !codeBlock && !table
          ? {
              bullets: bullets.slice(0, 4).map((b) => trimToMaxWords(b, 16)),
            }
          : {}),
        ...(table ? { table } : {}),
        ...(codeBlock ? { codeBlock: { label: sub.title, ...codeBlock } } : {}),
      });
    });

    // Example slide
    const ex = subMap.get('example');
    if (ex) {
      const codeBlock = extractCodeBlock(ex.body);
      const table = parseMarkdownTable(ex.body);
      const paras = extractParagraphs(ex.body);
      const bullets = extractBullets(ex.body);
      slides.push({
        id: 'slide-example',
        kind: 'example',
        kicker: 'Real example',
        headline: ex.title,
        ...(paras[0] ? { lead: trimToMaxWords(paras[0], 34) } : {}),
        ...(bullets.length > 0 ? { bullets: bullets.slice(0, 4).map((b) => trimToMaxWords(b, 18)) } : {}),
        ...(table ? { table } : {}),
        ...(codeBlock ? { codeBlock: { label: 'Copy-ready template', ...codeBlock } } : {}),
      });
    }

    // Activity slide
    const act = subMap.get('activity');
    const actBullets = act ? extractBullets(act.body) : [];
    const actParas = act ? extractParagraphs(act.body) : [];
    slides.push({
      id: 'slide-activity',
      kind: 'activity',
      kicker: 'Hands-on drill',
      headline: act ? act.title : `Practice: ${heading}`,
      lead: trimToMaxWords(
        actParas[0] || `Apply the rules from ${heading} on a real client brief before moving on.`,
        34
      ),
      bullets:
        actBullets.length > 0
          ? actBullets.slice(0, 4).map((b) => trimToMaxWords(b, 18))
          : [
              'Review your source notes and flag any missing facts.',
              'Draft one clean output following the structure shown above.',
              'Run a quick read-aloud and Incognito link check before finishing.',
            ],
    });

    // Takeaways
    const rawTakeaways = subMap.get('takeaways') ? extractBullets(subMap.get('takeaways')) : [];
    const takeaways =
      rawTakeaways.length > 0
        ? rawTakeaways.slice(0, 4)
        : [
            trimToMaxWords(learningGoal, 20),
            ...(introBullets.slice(0, 2).map((b) => trimToMaxWords(b, 18))),
          ].slice(0, 3);

    slides.push({
      id: 'slide-takeaways',
      kind: 'takeaways',
      kicker: 'Key takeaways',
      headline: 'Lock these habits before the quiz',
      bullets: takeaways,
    });

    // Quiz parsing (supports `Q1: ... / - [x] Correct / - [ ] Wrong / > Explanation` OR smart fallback)
    const quiz = parseQuizBlock(subMap.get('quiz'), heading, takeaways, learningGoal);

    const totalWords = countWords(rest);
    const durationMinutes = Math.max(5, Math.min(10, Math.round(totalWords / 110) + 4));

    return {
      moduleSlug: baseSlug,
      lessonSlug,
      order: lessonOrder,
      title: heading,
      durationMinutes,
      learningGoal,
      ...(heroImage ? { heroImage, heroAlt: `${heading} visual` } : {}),
      slides,
      quiz,
      takeaways,
    };
  });

  const coverImage = findImage(baseSlug, 'cover');
  const estimatedMinutes = lessons.reduce((acc, l) => acc + l.durationMinutes, 0);

  return {
    moduleMeta: {
      slug: baseSlug,
      order,
      title: moduleTitle,
      subtitle: meta.subtitle || 'Clear Brand Studio Training Module',
      audience: meta.audience || 'AI Growth Operators and freelancers',
      summary:
        meta.summary ||
        `Structured ${lessons.length}-lesson interactive training module built from source/${fileName}.`,
      outcomes: meta.outcomes || lessons.slice(0, 4).map((l) => l.learningGoal),
      estimatedMinutes,
      lessonCount: lessons.length,
      ...(coverImage ? { coverImage, coverAlt: `${moduleTitle} cover` } : {}),
      sourceFile: `source/${fileName}`,
      updatedAt: meta.updatedAt || new Date().toISOString().slice(0, 10),
    },
    lessons,
  };
}

function parseQuizBlock(quizRaw, heading, takeaways, learningGoal) {
  if (quizRaw) {
    const blocks = quizRaw
      .split(/\r?\n(?=Q\d+[:.]|\d+\.\s+\*\*)/)
      .map((b) => b.trim())
      .filter(Boolean);
    const parsed = [];
    for (const block of blocks) {
      const lines = block.split(/\r?\n/).map((l) => l.trim());
      const qLine = lines[0]
        .replace(/^(Q\d+[:.]|\d+\.)\s*/i, '')
        .replace(/\*\*/g, '')
        .trim();
      const options = [];
      let correctIndex = 0;
      let explanation = 'Review the core rule from this lesson to verify.';
      for (const l of lines.slice(1)) {
        const optMatch = l.match(/^-\s*\[([ xX])\]\s*(.+)$/);
        if (optMatch) {
          if (optMatch[1].toLowerCase() === 'x') correctIndex = options.length;
          options.push(optMatch[2].trim());
        } else if (l.startsWith('>')) {
          explanation = l.replace(/^>\s*/, '').replace(/^Explanation:\s*/i, '').trim();
        }
      }
      if (qLine && options.length >= 2) {
        parsed.push({ question: qLine, options, correctIndex, explanation });
      }
    }
    if (parsed.length >= 1) return parsed;
  }

  // Deterministic 3-question comprehension check fallback for plain Markdown drops
  return [
    {
      question: `What is the primary operational goal of "${heading}"?`,
      options: [
        trimToMaxWords(learningGoal, 18),
        'Ship unedited AI output quickly without checking client facts.',
        'Skip documentation and guess missing client details.',
      ],
      correctIndex: 0,
      explanation: `This lesson focuses directly on: ${learningGoal}`,
    },
    {
      question: 'Which practice protects client trust when applying this workflow?',
      options: [
        'Relying on generic buzzwords instead of verified specifics.',
        'Locking every claim to the approved client brief and flagging gaps clearly.',
        'Sending drafts before testing share permissions.',
      ],
      correctIndex: 1,
      explanation: 'Clear Brand Studio requires human-checked facts and explicit [ASK CLIENT] flags for any missing detail.',
    },
    {
      question: `Which takeaway best summarizes "${heading}"?`,
      options: [
        'Use one generic template without adapting to the client context.',
        'Wait passively until every instruction is written out in full.',
        takeaways[0] || 'Execute systematically with clear verification before handoff.',
      ],
      correctIndex: 2,
      explanation: takeaways[0] || 'Disciplined verification separates high-value operators from commodity VAs.',
    },
  ];
}

function writeMarkdownWithFrontmatter(destPath, data, body = '') {
  ensureDir(path.dirname(destPath));
  const yamlStr = YAML.stringify(data, { lineWidth: 100 });
  const content = `---\n${yamlStr}---\n${body ? `\n${body.trim()}\n` : ''}`;
  fs.writeFileSync(destPath, content, 'utf8');
}

function writeNanoBananaPromptSheet(moduleMeta, lessons) {
  const promptPath = path.join(SOURCE_DIR, `${moduleMeta.slug}-image-prompts.md`);
  const styleLock =
    'Bright natural daylight, 35mm documentary editorial photography, clean CBS Daylight palette (cool-pearl off-white, soft slate, subtle cobalt accents), generous uncluttered negative space on the left third for HTML overlay, shallow depth of field, authentic textures. STRICTLY ZERO TEXT, ZERO LETTERS, ZERO NUMBERS, ZERO LOGOS, ZERO WATERMARKS. --ar 16:9';

  const lines = [
    `# Nano Banana Pro Prompt Sheet — ${moduleMeta.title}`,
    '',
    `Drop your rendered 16:9 PNG/JPG/WebP files into \`source/images/${moduleMeta.slug}/\` using the exact filenames below, then run \`npm run build-course\` to swap them into the slide deck automatically.`,
    '',
    '## Shared Zero-Text Style Lock',
    '```text',
    styleLock,
    '```',
    '',
    `## 0. Course / Module Cover (\`cover.png\`)`,
    '```text',
    `Minimalist sunlit modern creative studio desk representing "${moduleMeta.title}", clean architectural composition, closed linen notebook with cobalt pen, bright matte desk surface, ${styleLock}`,
    '```',
    '',
  ];

  lessons.forEach((lesson) => {
    const fileBase = `lesson-${String(lesson.order).padStart(2, '0')}.png`;
    lines.push(`## ${lesson.order}. ${lesson.title} (\`${fileBase}\`)`);
    lines.push('```text');
    lines.push(
      `Candid daylight editorial still life illustrating "${lesson.title}" (${lesson.learningGoal}), clean visual metaphor with real tactile props, ${styleLock}`
    );
    lines.push('```');
    lines.push('');

    // Also emit Nano Banana Pro prompts for any inner storytelling slide visuals
    (lesson.slides || []).forEach((s) => {
      if (s.image && s.image.src) {
        const base = path.basename(s.image.src, path.extname(s.image.src));
        if (base !== `lesson-${String(lesson.order).padStart(2, '0')}`) {
          lines.push(`### Slide Visual: ${s.headline} (\`${base}.png\`)`);
          lines.push('```text');
          lines.push(
            `Candid 35mm daylight storytelling photograph illustrating "${s.headline}" (${s.image.alt || s.lead || lesson.title}), ${styleLock}`
          );
          lines.push('```');
          lines.push('');
        }
      }
    });
  });

  fs.writeFileSync(promptPath, lines.join('\n'), 'utf8');
}

function lintSlides(moduleSlug, lessons) {
  let warnings = 0;
  for (const lesson of lessons) {
    for (const slide of lesson.slides) {
      // Count core narrative text (headline + lead) against the 40-word slide rule
      const narrativeWords = countWords(`${slide.headline || ''} ${slide.lead || ''}`);
      if (narrativeWords > MAX_SLIDE_WORDS) {
        console.warn(
          `  [word-limit] ${moduleSlug}/${lesson.lessonSlug} (${slide.id}): ${narrativeWords} words (target <= ${MAX_SLIDE_WORDS})`
        );
        warnings++;
      }
    }
  }
  return warnings;
}

async function optionalGenerateMissingImages(moduleMeta, lessons) {
  if (!GEN_IMAGES) return;
  loadEnv();
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('  [--images] Skipped: GEMINI_API_KEY not found in .env (using existing/drop-in visuals).');
    return;
  }
  const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image';
  const imgDir = path.join(SOURCE_IMAGES_DIR, moduleMeta.slug);
  ensureDir(imgDir);

  const targets = [
    { name: 'cover', topic: moduleMeta.title, goal: moduleMeta.summary },
    ...lessons.map((l) => ({
      name: `lesson-${String(l.order).padStart(2, '0')}`,
      topic: l.title,
      goal: l.learningGoal,
    })),
  ];

  for (const t of targets) {
    if (findImage(moduleMeta.slug, t.name)) continue;
    const prompt = `Bright natural daylight 35mm editorial studio photograph illustrating "${t.topic}" (${t.goal}). Clean cool-pearl white desk and subtle cobalt accents, generous negative space on left third. STRICTLY ZERO TEXT, ZERO LETTERS, ZERO NUMBERS, ZERO LOGOS, ZERO WATERMARKS. Wide 16:9 composition.`;
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ['IMAGE'] },
        }),
      });
      if (!res.ok) {
        console.warn(`  [--images] API returned ${res.status} for ${t.name}; skipping.`);
        continue;
      }
      const json = await res.json();
      const part = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
      if (part?.inlineData?.data) {
        const outPath = path.join(imgDir, `${t.name}.png`);
        fs.writeFileSync(outPath, Buffer.from(part.inlineData.data, 'base64'));
        console.log(`  [--images] Generated ${outPath}`);
      }
    } catch (err) {
      console.warn(`  [--images] Failed for ${t.name}: ${err.message}`);
    }
  }
}

async function main() {
  if (!fs.existsSync(SOURCE_DIR)) {
    console.error('Error: /source directory not found.');
    process.exit(1);
  }

  const sourceFiles = fs
    .readdirSync(SOURCE_DIR)
    .filter((f) => f.endsWith('.md') && !f.endsWith('-image-prompts.md'))
    .sort();

  if (sourceFiles.length === 0) {
    console.error('Error: No .md files found in /source.');
    process.exit(1);
  }

  cleanDir(CONTENT_MODULES_DIR);
  cleanDir(CONTENT_LESSONS_DIR);

  let totalModules = 0;
  let totalLessons = 0;
  let totalWarnings = 0;

  for (const fileName of sourceFiles) {
    const raw = fs.readFileSync(path.join(SOURCE_DIR, fileName), 'utf8');
    let { moduleMeta, lessons } = parseStructuredModule(fileName, raw);

    if (GEN_IMAGES) {
      await optionalGenerateMissingImages(moduleMeta, lessons);
      ({ moduleMeta, lessons } = parseStructuredModule(fileName, raw));
    }

    writeMarkdownWithFrontmatter(
      path.join(CONTENT_MODULES_DIR, `${moduleMeta.slug}.md`),
      moduleMeta
    );

    const lessonDir = path.join(CONTENT_LESSONS_DIR, moduleMeta.slug);
    ensureDir(lessonDir);

    for (const lesson of lessons) {
      writeMarkdownWithFrontmatter(
        path.join(lessonDir, `${lesson.lessonSlug}.md`),
        lesson
      );
    }

    writeNanoBananaPromptSheet(moduleMeta, lessons);
    totalWarnings += lintSlides(moduleMeta.slug, lessons);
    totalModules++;
    totalLessons += lessons.length;

    console.log(
      `✓ Converted source/${fileName} -> ${lessons.length} lessons (${moduleMeta.estimatedMinutes} min) + prompt sheet`
    );
  }

  console.log(
    `\nSummary: ${totalModules} module(s), ${totalLessons} lesson(s), ${totalWarnings} word-limit warning(s).`
  );

  if (!SKIP_BUILD) {
    console.log('\nRunning Astro static build...');
    execSync('npx astro build', { stdio: 'inherit', cwd: ROOT });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
