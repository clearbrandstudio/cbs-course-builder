import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const tableSchema = z.object({
  caption: z.string().optional(),
  headers: z.array(z.string()),
  rows: z.array(z.array(z.string())),
  highlightLastRow: z.boolean().optional(),
});

const calloutSchema = z.object({
  title: z.string(),
  body: z.string(),
  tone: z.enum(['info', 'success', 'warning', 'danger']).default('info'),
});

const codeBlockSchema = z.object({
  label: z.string().optional(),
  language: z.string().optional(),
  code: z.string(),
  copyable: z.boolean().default(true),
});

const slideSchema = z.object({
  id: z.string(),
  kind: z
    .enum([
      'goal',
      'concept',
      'visual',
      'example',
      'steps',
      'table',
      'prompt',
      'activity',
      'lab-xray',
      'lab-flipcards',
      'lab-scorecard',
      'lab-timer',
      'lab-ratecalc',
      'lab-inspector',
      'lab-moto',
      'lab-funnel',
      'visual-bars',
      'chrome-gemini',
      'photo-compare',
      'shop-card',
      'safe-zone',
      'cheat-sheet',
      'compare-cards',
      'fact-sheet',
      'takeaways',
      'react-hero-parallax',
      'react-timeline',
      'react-slop-meter',
      'react-reputation-lens',
      'react-chef-toggle',
      'react-8020-gate',
      'react-delegation-matrix',
      'react-slop-wipe',
      'react-typo-glitch',
      'react-layer-peeler',
      'react-prompt-builder',
      'react-agent-shift',
      'react-agent-pipeline',
      'react-qa-deck',
      'react-cheatsheet-pack',
      'm4-use-cases',
      'm4-tool-picker',
      'm4-limitations',
      'm4-human-8020',
      'm4-crit-method',
      'm4-crit-vs-bad',
      'm4-funnel-101',
      'm4-everyday-proof',
      'm4-live-demo',
      'm4-qa-deck',
      'm5-myths-8020',
      'm5-crit-method',
      'm5-skill-finder',
      'm5-profile-builder',
      'm5-cv-builder',
      'm5-cover-letter',
      'm5-interview-prep',
      'm5-live-challenge',
      'm5-human-safety',
      'm5-seven-day-qa',
    ])
    .default('concept'),
  theme: z.enum(['light', 'dark']).optional(),
  kicker: z.string().optional(),
  headline: z.string(),
  lead: z.string().optional(),
  bullets: z.array(z.string()).optional(),
  steps: z
    .array(
      z.object({
        title: z.string(),
        detail: z.string(),
      })
    )
    .optional(),
  table: tableSchema.optional(),
  callout: calloutSchema.optional(),
  codeBlock: codeBlockSchema.optional(),
  image: z
    .object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
      badge: z.string().optional(),
    })
    .optional(),
  labConfig: z.record(z.string(), z.unknown()).optional(),
});

const quizQuestionSchema = z.object({
  question: z.string(),
  options: z.array(z.string()).min(2),
  correctIndex: z.number().int().min(0),
  explanation: z.string(),
});

const modules = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/modules' }),
  schema: z.object({
    slug: z.string(),
    order: z.number().int(),
    title: z.string(),
    subtitle: z.string(),
    audience: z.string(),
    summary: z.string(),
    outcomes: z.array(z.string()),
    estimatedMinutes: z.number().int(),
    lessonCount: z.number().int(),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    sourceFile: z.string(),
    updatedAt: z
      .union([z.string(), z.date()])
      .transform((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v)),
  }),
});

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lessons' }),
  schema: z.object({
    moduleSlug: z.string(),
    lessonSlug: z.string(),
    order: z.number().int(),
    title: z.string(),
    durationMinutes: z.number().int(),
    learningGoal: z.string(),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    slides: z.array(slideSchema),
    quiz: z.array(quizQuestionSchema).min(1),
    takeaways: z.array(z.string()).min(1),
  }),
});

export const collections = { modules, lessons };
