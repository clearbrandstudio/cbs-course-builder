import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  TrendingUp,
  Store,
  Sparkles,
  MessageSquare,
  FileText,
  AlertTriangle,
  Bot,
  Compass,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Unlock,
  Layers,
  UserCheck,
  HelpCircle,
  Target,
  Image as ImageIcon,
  PenTool,
  XCircle,
  ArrowRight,
  Snowflake,
  Flame,
  Sun,
  Coffee,
  Utensils,
  Moon,
  Copy,
  Check,
  Download,
  Award,
  Printer,
  RotateCcw,
  Eye,
  Zap,
  Clock,
} from 'lucide-react';

interface IslandProps {
  kind: string;
  baseUrl?: string;
  labConfig?: Record<string, any>;
}

function joinBase(baseUrl: string | undefined, path: string): string {
  const b = (baseUrl || '/').replace(/\/+$/, '');
  const p = path.replace(/^\/+/, '');
  return `${b}/${p}`;
}

function AvatarCutout({
  baseUrl,
  file,
  alt,
  pillText,
  pillTone = 'accent',
  accentColor = '#2563EB',
  size = 'md',
}: {
  baseUrl?: string;
  file: string;
  alt: string;
  pillText?: string;
  pillTone?: 'accent' | 'success' | 'warning' | 'danger';
  accentColor?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  return (
    <div className={`m4-avatar-stage m4-avatar-stage--${size}`}>
      {/* Layer 1/4: Geometric SVG aura behind the transparent cutout */}
      <svg className="m4-avatar-svg" viewBox="0 0 280 280" aria-hidden="true">
        <defs>
          <radialGradient id={`m4-aura-${file.slice(0, 10)}`} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.22" />
            <stop offset="65%" stopColor={accentColor} stopOpacity="0.06" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="140" cy="148" r="118" fill={`url(#m4-aura-${file.slice(0, 10)})`} />
        <circle
          cx="140"
          cy="148"
          r="98"
          fill="none"
          stroke={accentColor}
          strokeWidth="1.6"
          strokeDasharray="6 7"
          opacity="0.34"
        />
        <circle cx="140" cy="148" r="74" fill="none" stroke={accentColor} strokeWidth="1.2" opacity="0.22" />
        {/* Floating crisp 4-point sparkles */}
        <path
          d="M44 62 L48 70 L56 74 L48 78 L44 86 L40 78 L32 74 L40 70 Z"
          fill="#F59E0B"
          opacity="0.82"
        />
        <path
          d="M236 188 L239 194 L245 197 L239 200 L236 206 L233 200 L227 197 L233 194 Z"
          fill={accentColor}
          opacity="0.7"
        />
        <circle cx="228" cy="68" r="5" fill="#16A34A" opacity="0.55" />
      </svg>

      {/* Grounded ambient floor shadow */}
      <div className="m4-floor-shadow" aria-hidden="true" />

      {/* Layer 3: Break-out transparent PNG avatar */}
      <motion.img
        src={joinBase(baseUrl, `/images/brand/jo-ed/${file}`)}
        alt={alt}
        className="m4-avatar-img"
        loading="eager"
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Layer 4: Floating glass pill */}
      {pillText && (
        <div className="m4-glass-pill" data-tone={pillTone}>
          <Sparkles size={13} />
          <span>{pillText}</span>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * SLIDE 01 — Cover & Hook (3-Layer Parallax Hero Stage)
 * ========================================================================== */
function CoverParallax({ baseUrl }: { baseUrl?: string }) {
  return (
    <div className="m4-cover-stage">
      {/* Layer 1: Geometric rays + dot-grid SVG */}
      <svg className="m4-cover-rays" viewBox="0 0 440 380" aria-hidden="true">
        <defs>
          <radialGradient id="m4-cover-glow" cx="52%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.24" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="225" cy="200" r="168" fill="url(#m4-cover-glow)" />
        <g stroke="#2563EB" strokeOpacity="0.16" strokeWidth="1.3">
          <line x1="225" y1="200" x2="40" y2="62" />
          <line x1="225" y1="200" x2="128" y2="24" />
          <line x1="225" y1="200" x2="296" y2="22" />
          <line x1="225" y1="200" x2="402" y2="78" />
          <line x1="225" y1="200" x2="416" y2="246" />
          <line x1="225" y1="200" x2="36" y2="254" />
        </g>
        <circle cx="225" cy="200" r="138" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="8 8" opacity="0.34" />
        <circle cx="225" cy="200" r="102" fill="none" stroke="#F59E0B" strokeWidth="1.4" opacity="0.36" />
        <path d="M72 82 L77 92 L87 97 L77 102 L72 112 L67 102 L57 97 L67 92 Z" fill="#F59E0B" opacity="0.88" />
        <path d="M368 112 L372 120 L380 124 L372 128 L368 136 L364 128 L356 124 L364 120 Z" fill="#2563EB" opacity="0.72" />
        <circle cx="352" cy="284" r="7" fill="#16A34A" opacity="0.6" />
      </svg>

      {/* Layer 4 Top Pill */}
      <div className="m4-cover-pill m4-cover-pill--top">
        <Clock size={14} />
        <span>60-Min Live Workshop · 2PM KH / 3PM PH</span>
      </div>

      {/* Layer 3: Full-height break-out transparent avatar */}
      <div className="m4-floor-shadow m4-floor-shadow--cover" aria-hidden="true" />
      <motion.img
        src={joinBase(baseUrl, '/images/brand/jo-ed/joed-wave-coffee-alpha.png')}
        alt="Jo-Ed waving with coffee cup"
        className="m4-cover-avatar"
        loading="eager"
        initial={{ opacity: 0, y: 18, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Layer 4 Bottom Floating Chips */}
      <div className="m4-cover-pill m4-cover-pill--bl">
        <Zap size={13} />
        <span>CRIT Prompting</span>
      </div>
      <div className="m4-cover-pill m4-cover-pill--br">
        <Target size={13} />
        <span>Cold · Warm · Hot</span>
      </div>
    </div>
  );
}

/* ============================================================================
 * SLIDE 02 — Real AI Use Cases (Interactive 3-Tab Selector)
 * ========================================================================== */
const USE_CASE_TABS = [
  {
    id: 'work',
    label: 'For Work',
    icon: Briefcase,
    tagline: 'Save 30 to 60 minutes on boring daily tasks.',
    wins: [
      { title: 'Summarize long threads', desc: 'Turn 40 messy messages or meeting notes into 5 clear action items.' },
      { title: 'Write polite replies fast', desc: 'Draft clear emails, updates, and follow-ups in half the time.' },
      { title: 'Turn rough notes into plans', desc: 'Drop messy bullet points and get a clean step-by-step checklist.' },
    ],
    pill: 'Work smarter, not later',
  },
  {
    id: 'career',
    label: 'For Career Growth',
    icon: TrendingUp,
    tagline: 'Stand out faster when applying or leveling up.',
    wins: [
      { title: 'Polish your CV & LinkedIn', desc: 'Turn plain job duties into clear, measurable results.' },
      { title: 'Practice live interviews', desc: 'Ask AI to act as a hiring manager and drill tough questions.' },
      { title: 'Learn new skills faster', desc: 'Ask for plain-English breakdowns of tools, terms, or reports.' },
    ],
    pill: 'Your 24/7 career coach',
  },
  {
    id: 'business',
    label: 'For Small Business',
    icon: Store,
    tagline: 'Ship steady marketing without hiring a big team.',
    wins: [
      { title: 'Fast customer replies', desc: 'Answer price, hours, and booking questions warmly in seconds.' },
      { title: 'Menus, offers & social posts', desc: 'Draft Facebook, Telegram, and TikTok captions from one brief.' },
      { title: 'Brainstorm promos & hooks', desc: 'Get 10 fresh campaign angles before you pick your favorite 1.' },
    ],
    pill: 'Small team, big output',
  },
] as const;

function UseCasesLab({ baseUrl }: { baseUrl?: string }) {
  const [active, setActive] = useState<'work' | 'career' | 'business'>('work');
  const current = USE_CASE_TABS.find((t) => t.id === active) || USE_CASE_TABS[0];

  return (
    <div className="m4-split-layout">
      <div className="m4-main-col">
        <div className="m4-tab-bar" role="tablist" aria-label="AI use case categories">
          {USE_CASE_TABS.map((tab) => {
            const IconComp = tab.icon;
            const isSel = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                className={`m4-tab-btn ${isSel ? 'is-active' : ''}`}
                onClick={() => setActive(tab.id)}
              >
                <IconComp size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="m4-card-stack"
          >
            <div className="m4-banner-note">{current.tagline}</div>
            <div className="m4-win-grid">
              {current.wins.map((w, i) => (
                <div key={w.title} className="m4-glass-card m4-win-card">
                  <span className="m4-num-badge">0{i + 1}</span>
                  <div>
                    <div className="m4-card-title">{w.title}</div>
                    <p className="m4-card-desc">{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-lesson1-alpha.png"
        alt="Jo-Ed pointing to everyday AI wins"
        pillText={current.pill}
        pillTone="accent"
        accentColor="#2563EB"
      />
    </div>
  );
}

/* ============================================================================
 * SLIDE 03 — Which AI Tool to Use? (3-Card Plain-English Comparison)
 * ========================================================================== */
const AI_TOOLS = [
  {
    id: 'gemini',
    name: 'Google Gemini',
    badge: 'Best for Google Workspace',
    color: '#2563EB',
    oneLiner: 'Shines at daily research, images, and working right inside Gmail, Docs, and Drive.',
    bestFor: 'Google users, Gems (reusable helpers), and quick visual ideas.',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    badge: 'Best all-rounder',
    color: '#16A34A',
    oneLiner: 'Great everyday helper for brainstorming, role-play practice, and fast voice chats.',
    bestFor: 'Quick Q&A, interview rehearsal, and everyday drafting.',
  },
  {
    id: 'claude',
    name: 'Claude',
    badge: 'Best natural writer',
    color: '#D97706',
    oneLiner: 'Writes clean, human-sounding copy and handles long documents without losing the thread.',
    bestFor: 'Polished emails, proposals, and reading long PDFs.',
  },
] as const;

function ToolSvgIcon({ id }: { id: string }) {
  if (id === 'gemini') {
    return (
      <svg viewBox="0 0 36 36" className="m4-tool-svg" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#EFF6FF" />
        <path d="M18 6 C19 14 22 17 30 18 C22 19 19 22 18 30 C17 22 14 19 6 18 C14 17 17 14 18 6 Z" fill="#2563EB" />
      </svg>
    );
  }
  if (id === 'chatgpt') {
    return (
      <svg viewBox="0 0 36 36" className="m4-tool-svg" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#F0FDF4" />
        <circle cx="18" cy="18" r="9.5" fill="none" stroke="#16A34A" strokeWidth="2.4" strokeDasharray="11 4" />
        <circle cx="18" cy="18" r="3.5" fill="#16A34A" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="m4-tool-svg" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="#FFFBEB" />
      <path d="M11 24 L18 10 L25 24" fill="none" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="13.5" y1="20" x2="22.5" y2="20" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function ToolPickerLab({ baseUrl }: { baseUrl?: string }) {
  const [selected, setSelected] = useState<string>('gemini');
  const current = AI_TOOLS.find((t) => t.id === selected) || AI_TOOLS[0];

  return (
    <div className="m4-split-layout">
      <div className="m4-main-col">
        <div className="m4-three-col">
          {AI_TOOLS.map((tool) => {
            const isSel = tool.id === selected;
            return (
              <button
                key={tool.id}
                type="button"
                className={`m4-glass-card m4-tool-card ${isSel ? 'is-selected' : ''}`}
                onClick={() => setSelected(tool.id)}
                style={{ '--m4-accent': tool.color } as React.CSSProperties}
              >
                <div className="m4-tool-head">
                  <ToolSvgIcon id={tool.id} />
                  <span className="m4-pill-tag">{tool.badge}</span>
                </div>
                <div className="m4-card-title">{tool.name}</div>
                <p className="m4-card-desc">{tool.oneLiner}</p>
              </button>
            );
          })}
        </div>

        <div className="m4-callout-bar" data-tone="info">
          <Sparkles size={16} />
          <div>
            <strong>Start free — you don't need 10 paid tools.</strong>{' '}
            <span>{current.name} pick: {current.bestFor}</span>
          </div>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-bottle-alpha.png"
        alt="Jo-Ed holding a clean toolkit bottle"
        pillText="Pick 1 free tool first"
        pillTone="success"
        accentColor="#16A34A"
      />
    </div>
  );
}

/* ============================================================================
 * SLIDE 04 — What AI Gets Wrong (Click-to-Expose 3 Limitation Cards)
 * ========================================================================== */
const LIMITATIONS = [
  {
    id: 'facts',
    icon: AlertTriangle,
    title: 'Makes Up Facts',
    subtitle: 'Confident hallucinations',
    failExample: 'AI wrote: "Open 24/7 with $1 iced coffee!" — Your real shop closes at 6 PM and coffee is $2.50.',
    fix: 'Always verify prices, dates, hours, and numbers yourself.',
  },
  {
    id: 'robot',
    icon: Bot,
    title: 'Sounds Like a Robot',
    subtitle: 'Generic hype words',
    failExample: 'AI wrote: "Unlock seamless synergy and elevate your beverage journey today!" — Nobody talks like that.',
    fix: 'Swap stiff words for how you actually talk to a friend.',
  },
  {
    id: 'context',
    icon: Compass,
    title: 'Zero Real Context',
    subtitle: 'Guesses your audience',
    failExample: 'AI wrote a winter snow promo for a clinic in sunny Phnom Penh or Manila.',
    fix: 'Feed AI your real city, customer, and goal first.',
  },
] as const;

function LimitationsLab({ baseUrl }: { baseUrl?: string }) {
  const [exposed, setExposed] = useState<Record<string, boolean>>({ facts: true });

  const toggle = (id: string) => {
    setExposed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const count = Object.values(exposed).filter(Boolean).length;

  return (
    <div className="m4-split-layout">
      <div className="m4-main-col">
        <div className="m4-three-col">
          {LIMITATIONS.map((item) => {
            const IconComp = item.icon;
            const isOpen = Boolean(exposed[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                className={`m4-glass-card m4-limit-card ${isOpen ? 'is-exposed' : ''}`}
                onClick={() => toggle(item.id)}
              >
                <div className="m4-limit-top">
                  <span className="m4-limit-icon">
                    <IconComp size={16} />
                  </span>
                  <span className="m4-limit-state">{isOpen ? 'Exposed' : 'Click to expose'}</span>
                </div>
                <div className="m4-card-title">{item.title}</div>
                <div className="m4-limit-sub">{item.subtitle}</div>
                {isOpen ? (
                  <div className="m4-limit-reveal">
                    <p className="m4-fail-quote">{item.failExample}</p>
                    <p className="m4-fix-line">Fix: {item.fix}</p>
                  </div>
                ) : (
                  <div className="m4-limit-locked">
                    <Eye size={14} />
                    <span>Tap to see a funny AI fail</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="m4-callout-bar" data-tone="warning">
          <AlertTriangle size={16} />
          <span>
            <strong>{count}/3 blind spots exposed.</strong> AI predicts likely words — it does not know your truth.
          </span>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-scam-alpha.png"
        alt="Jo-Ed warning about fake AI facts"
        pillText="Never ship unchecked"
        pillTone="danger"
        accentColor="#DC2626"
      />
    </div>
  );
}

/* ============================================================================
 * SLIDE 05 — Human Intervention Is Your #1 Skill (80/20 Interactive Gate)
 * ========================================================================== */
const HUMAN_CHECKS = [
  { id: 'facts', title: '1. Verify every fact', desc: 'Check prices, dates, names, and links.' },
  { id: 'voice', title: '2. Add your real voice', desc: 'Cut robot hype. Keep it warm and clear.' },
  { id: 'privacy', title: '3. Protect private info', desc: 'No phone numbers, bank details, or passwords.' },
] as const;

function Human8020Lab({ baseUrl }: { baseUrl?: string }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    facts: true,
    voice: false,
    privacy: false,
  });

  const toggle = (id: string) => setChecked((p) => ({ ...p, [id]: !p[id] }));
  const doneCount = Object.values(checked).filter(Boolean).length;
  const allReady = doneCount === 3;

  return (
    <div className="m4-split-layout">
      <div className="m4-main-col">
        {/* Visual 80/20 Split Bar */}
        <div className="m4-glass-card m4-split-bar-card">
          <div className="m4-bar-labels">
            <span><strong>AI = 80%</strong> Fast first draft</span>
            <span className="m4-bar-human-lbl"><strong>YOU = 20%</strong> Trust &amp; judgment</span>
          </div>
          <div className="m4-bar-track" aria-hidden="true">
            <div className="m4-bar-ai">80% Speed</div>
            <div className={`m4-bar-human ${allReady ? 'is-ready' : ''}`}>20% Value</div>
          </div>
        </div>

        {/* 3-Step Interactive Human Check Gate */}
        <div className="m4-check-grid">
          {HUMAN_CHECKS.map((item) => {
            const on = Boolean(checked[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                className={`m4-glass-card m4-check-btn ${on ? 'is-checked' : ''}`}
                onClick={() => toggle(item.id)}
              >
                <span className="m4-check-box">
                  {on ? <CheckCircle2 size={18} /> : <span className="m4-check-empty" />}
                </span>
                <div>
                  <div className="m4-card-title">{item.title}</div>
                  <p className="m4-card-desc">{item.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Unlockable Ready-to-Ship Seal */}
        <div className={`m4-ship-seal ${allReady ? 'is-unlocked' : ''}`}>
          {allReady ? <Unlock size={17} /> : <Lock size={17} />}
          <span>
            {allReady
              ? 'Ready to Ship — human-checked, accurate, and safe to send!'
              : `Complete all 3 Human Checks (${doneCount}/3 done) to unlock Ready to Ship.`}
          </span>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-audit-alpha.png"
        alt="Jo-Ed doing a careful human check"
        pillText={allReady ? 'Approved by You' : 'Human Check Gate'}
        pillTone={allReady ? 'success' : 'warning'}
        accentColor={allReady ? '#16A34A' : '#D97706'}
      />
    </div>
  );
}

/* ============================================================================
 * SLIDE 06 — The CRIT Prompting Method (Interactive C-R-I-T Builder)
 * ========================================================================== */
const CRIT_STEPS = [
  {
    letter: 'C',
    word: 'Context',
    icon: Layers,
    short: 'Set the scene',
    detail: 'Tell AI who you are, who the audience is, and the real background facts.',
    sample: '"I run a small coffee shop in Phnom Penh for busy office workers..."',
    secret: false,
  },
  {
    letter: 'R',
    word: 'Role',
    icon: UserCheck,
    short: 'Pick the expert hat',
    detail: 'Give AI one clear job title so it writes with the right mindset and tone.',
    sample: '"Act as a friendly local marketing coach who writes in simple English."',
    secret: false,
  },
  {
    letter: 'I',
    word: 'Interview',
    icon: HelpCircle,
    short: 'The secret weapon',
    detail: 'Tell AI to ask YOU 3 quick questions before it writes — so it stops guessing!',
    sample: '"Before you write, ask me 3 short questions about my offer and goal."',
    secret: true,
  },
  {
    letter: 'T',
    word: 'Task',
    icon: Target,
    short: 'Name the exact output',
    detail: 'Say the exact format, length, and channel you want back.',
    sample: '"Then write 1 short Facebook post under 60 words with 1 clear call to action."',
    secret: false,
  },
] as const;

function CritMethodLab({ baseUrl }: { baseUrl?: string }) {
  const [active, setActive] = useState<string>('I');
  const current = CRIT_STEPS.find((s) => s.letter === active) || CRIT_STEPS[2];

  return (
    <div className="m4-split-layout">
      <div className="m4-main-col">
        {/* 4 Interactive CRIT Pills with SVG connector */}
        <div className="m4-crit-row">
          {CRIT_STEPS.map((step, i) => {
            const isSel = step.letter === active;
            return (
              <React.Fragment key={step.letter}>
                <button
                  type="button"
                  className={`m4-crit-pill ${isSel ? 'is-active' : ''} ${step.secret ? 'is-secret' : ''}`}
                  onClick={() => setActive(step.letter)}
                >
                  <span className="m4-crit-letter">{step.letter}</span>
                  <span className="m4-crit-word">{step.word}</span>
                  <span className="m4-crit-short">{step.short}</span>
                </button>
                {i < CRIT_STEPS.length - 1 && (
                  <ArrowRight size={15} className="m4-crit-arrow" aria-hidden="true" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Active Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.letter}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="m4-glass-card m4-crit-detail"
          >
            <div className="m4-crit-detail-head">
              <span className="m4-crit-badge">{current.letter} = {current.word}</span>
              {current.secret && <span className="m4-secret-tag">Secret Weapon</span>}
            </div>
            <p className="m4-crit-desc">{current.detail}</p>
            <div className="m4-crit-sample">{current.sample}</div>
          </motion.div>
        </AnimatePresence>

        {/* Works Everywhere Strip */}
        <div className="m4-works-strip">
          <span className="m4-works-chip"><PenTool size={13} /> Writing &amp; posts</span>
          <span className="m4-works-chip"><ImageIcon size={13} /> Image briefs</span>
          <span className="m4-works-chip"><Briefcase size={13} /> Any work or career task</span>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-crit-alpha.png"
        alt="Jo-Ed demonstrating the CRIT prompting method"
        pillText="Ask me 3 questions first"
        pillTone="accent"
        accentColor="#2563EB"
      />
    </div>
  );
}

/* ============================================================================
 * SLIDE 07 — Live Demo: Bad Prompt vs. CRIT Prompt (3-Mode Switcher)
 * ========================================================================== */
const VS_MODES = [
  {
    id: 'content',
    label: 'Content / Post',
    icon: PenTool,
    bad: 'Write a Facebook post for my coffee shop.',
    badResult: 'Generic hype post with fake deals and stiff robot words.',
    crit: [
      'C: Small Phnom Penh cafe serving busy office workers, $2.50 iced latte.',
      'R: Act as a friendly local social media writer.',
      "I: Ask me 3 quick questions about today's vibe before writing.",
      'T: Write 1 warm 50-word Facebook post with 1 clear order link.',
    ],
  },
  {
    id: 'image',
    label: 'Image Brief',
    icon: ImageIcon,
    bad: 'Make a cool photo of a burger.',
    badResult: 'Plastic, glowing fake burger that makes buyers doubt your real food.',
    crit: [
      'C: Real neighborhood cafe lunch promo for Facebook feed (16:9).',
      'R: Act as a commercial food photographer.',
      'I: Ask me 3 questions on lighting, table props, and mood first.',
      'T: Give 1 clean natural-light photo prompt with zero text in the image.',
    ],
  },
  {
    id: 'career',
    label: 'Career / Work Task',
    icon: Briefcase,
    bad: 'Fix my resume.',
    badResult: 'Buzzword-heavy summary that sounds like everyone else.',
    crit: [
      'C: Applying for Marketing Coordinator in Manila; 2 years managing FB pages.',
      'R: Act as a practical hiring manager.',
      'I: Ask me 3 questions about my proudest real numbers first.',
      'T: Rewrite 4 CV bullet points in plain English, under 16 words each.',
    ],
  },
] as const;

function CritVsBadLab({ baseUrl }: { baseUrl?: string }) {
  const [mode, setMode] = useState<'content' | 'image' | 'career'>('content');
  const [copiedSide, setCopiedSide] = useState<'bad' | 'good' | null>(null);
  const current = VS_MODES.find((m) => m.id === mode) || VS_MODES[0];

  const handleCopyPrompt = async (side: 'bad' | 'good') => {
    const text =
      side === 'bad'
        ? current.bad
        : current.crit
            .map((line) =>
              line
                .replace(/^C:\s*/, 'Context: ')
                .replace(/^R:\s*/, 'Role: ')
                .replace(/^I:\s*/, 'Interview: ')
                .replace(/^T:\s*/, 'Task: ')
            )
            .join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored in non-HTTPS contexts
    }
    setCopiedSide(side);
    setTimeout(() => setCopiedSide(null), 1800);
  };

  return (
    <div className="m4-split-layout">
      <div className="m4-main-col">
        <div className="m4-tab-bar" role="tablist" aria-label="Prompt comparison modes">
          {VS_MODES.map((m) => {
            const IconComp = m.icon;
            const isSel = m.id === mode;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                className={`m4-tab-btn ${isSel ? 'is-active' : ''}`}
                onClick={() => {
                  setMode(m.id);
                  setCopiedSide(null);
                }}
              >
                <IconComp size={15} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="m4-vs-grid"
          >
            {/* Bad Prompt */}
            <div className="m4-glass-card m4-vs-card m4-vs-card--bad">
              <div className="m4-vs-head m4-vs-head--split">
                <span className="m4-vs-head-lbl">
                  <XCircle size={16} />
                  <span>Bad 1-Line Prompt</span>
                </span>
                <button
                  type="button"
                  className="m4-copy-btn m4-copy-btn--bad"
                  onClick={() => handleCopyPrompt('bad')}
                  aria-label={`Copy bad prompt for ${current.label}`}
                >
                  {copiedSide === 'bad' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedSide === 'bad' ? 'Copied!' : 'Copy Bad'}</span>
                </button>
              </div>
              <div className="m4-prompt-box m4-prompt-box--bad">"{current.bad}"</div>
              <p className="m4-vs-note">Result: {current.badResult}</p>
            </div>

            {/* Crisp SVG VS Badge */}
            <div className="m4-vs-badge" aria-hidden="true">VS</div>

            {/* CRIT Prompt */}
            <div className="m4-glass-card m4-vs-card m4-vs-card--good">
              <div className="m4-vs-head m4-vs-head--split">
                <span className="m4-vs-head-lbl">
                  <CheckCircle2 size={16} />
                  <span>Full CRIT Prompt</span>
                </span>
                <button
                  type="button"
                  className="m4-copy-btn m4-copy-btn--good"
                  onClick={() => handleCopyPrompt('good')}
                  aria-label={`Copy CRIT prompt for ${current.label}`}
                >
                  {copiedSide === 'good' ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedSide === 'good' ? 'Copied!' : 'Copy CRIT'}</span>
                </button>
              </div>
              <ul className="m4-crit-list">
                {current.crit.map((line) => (
                  <li key={line}>
                    <strong>{line.slice(0, 2)}</strong>
                    <span>{line.slice(2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-chef-alpha.png"
        alt="Jo-Ed cooking up a structured CRIT prompt"
        pillText="Same AI, 10x better input"
        pillTone="success"
        accentColor="#16A34A"
        size="sm"
      />
    </div>
  );
}

/* ============================================================================
 * SLIDE 08 — Marketing 101: Cold -> Warm -> Hot Funnel (Interactive SVG Funnel)
 * ========================================================================== */
const FUNNEL_STAGES = [
  {
    id: 'cold',
    label: 'Cold — Strangers',
    icon: Snowflake,
    color: '#2563EB',
    mindset: '"Who are you, and why should I stop scrolling?"',
    goal: 'Grab attention with something fun, relatable, or eye-opening.',
    content: 'Short hook video, funny pain-point post, or surprising 1-line tip.',
  },
  {
    id: 'warm',
    label: 'Warm — Curious Followers',
    icon: Sun,
    color: '#D97706',
    mindset: '"You seem helpful. Can I actually trust you?"',
    goal: 'Build trust by teaching, showing proof, and answering real doubts.',
    content: 'Free checklist, before/after result, mini tutorial, or customer story.',
  },
  {
    id: 'hot',
    label: 'Hot — Ready to Buy',
    icon: Flame,
    color: '#DC2626',
    mindset: `"I'm ready. How do I book, order, or hire you?"`,
    goal: 'Make the next step dead simple with a clear offer and deadline.',
    content: 'Clear price, promo slot, direct message link, or "Book now" button.',
  },
] as const;

function Funnel101Lab({ baseUrl }: { baseUrl?: string }) {
  const [stage, setStage] = useState<'cold' | 'warm' | 'hot'>('cold');
  const current = FUNNEL_STAGES.find((s) => s.id === stage) || FUNNEL_STAGES[0];

  return (
    <div className="m4-split-layout">
      <div className="m4-main-col m4-funnel-grid">
        {/* Interactive Layered SVG Funnel */}
        <div className="m4-funnel-visual">
          <svg viewBox="0 0 340 240" className="m4-funnel-svg" role="group" aria-label="Interactive Cold Warm Hot Funnel">
            {/* Cold Trapezoid */}
            <g
              className={`m4-funnel-slice ${stage === 'cold' ? 'is-active' : ''}`}
              onClick={() => setStage('cold')}
              style={{ cursor: 'pointer' }}
            >
              <polygon
                points="14,12 326,12 288,78 52,78"
                fill={stage === 'cold' ? '#2563EB' : '#DBEAFE'}
                stroke="#2563EB"
                strokeWidth="2"
              />
              <text x="170" y="42" textAnchor="middle" fill={stage === 'cold' ? '#FFFFFF' : '#1E3A8A'} fontSize="14" fontWeight="800">
                1. COLD — STRANGERS
              </text>
              <text x="170" y="61" textAnchor="middle" fill={stage === 'cold' ? '#DBEAFE' : '#2563EB'} fontSize="11" fontWeight="600">
                Stop the scroll
              </text>
            </g>

            {/* Warm Trapezoid */}
            <g
              className={`m4-funnel-slice ${stage === 'warm' ? 'is-active' : ''}`}
              onClick={() => setStage('warm')}
              style={{ cursor: 'pointer' }}
            >
              <polygon
                points="58,88 282,88 244,154 96,154"
                fill={stage === 'warm' ? '#D97706' : '#FEF3C7'}
                stroke="#D97706"
                strokeWidth="2"
              />
              <text x="170" y="118" textAnchor="middle" fill={stage === 'warm' ? '#FFFFFF' : '#78350F'} fontSize="14" fontWeight="800">
                2. WARM — CURIOUS
              </text>
              <text x="170" y="137" textAnchor="middle" fill={stage === 'warm' ? '#FEF3C7' : '#B45309'} fontSize="11" fontWeight="600">
                Build real trust
              </text>
            </g>

            {/* Hot Trapezoid */}
            <g
              className={`m4-funnel-slice ${stage === 'hot' ? 'is-active' : ''}`}
              onClick={() => setStage('hot')}
              style={{ cursor: 'pointer' }}
            >
              <polygon
                points="84,164 256,164 226,228 114,228"
                fill={stage === 'hot' ? '#DC2626' : '#FEE2E2'}
                stroke="#DC2626"
                strokeWidth="2"
              />
              <text x="170" y="193" textAnchor="middle" fill={stage === 'hot' ? '#FFFFFF' : '#7F1D1D'} fontSize="12.5" fontWeight="800">
                3. HOT — READY
              </text>
              <text x="170" y="212" textAnchor="middle" fill={stage === 'hot' ? '#FEE2E2' : '#B91C1C'} fontSize="10.5" fontWeight="600">
                Clear offer &amp; action
              </text>
            </g>
          </svg>
        </div>

        {/* Selected Stage Detail Card */}
        <div className="m4-glass-card m4-funnel-detail" style={{ '--m4-accent': current.color } as React.CSSProperties}>
          <div className="m4-funnel-stage-pill" style={{ backgroundColor: current.color }}>
            {current.label}
          </div>
          <div className="m4-funnel-block">
            <span className="m4-mini-lbl">Buyer mindset</span>
            <p className="m4-mindset-quote">{current.mindset}</p>
          </div>
          <div className="m4-funnel-block">
            <span className="m4-mini-lbl">Your goal</span>
            <p className="m4-card-desc">{current.goal}</p>
          </div>
          <div className="m4-funnel-block">
            <span className="m4-mini-lbl">Best content</span>
            <p className="m4-card-desc">{current.content}</p>
          </div>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-funnel-alpha.png"
        alt="Jo-Ed walking through the marketing funnel"
        pillText="Right message, right stage"
        pillTone="accent"
        accentColor={current.color}
        size="sm"
      />
    </div>
  );
}

/* ============================================================================
 * SLIDE 09 — Everyday Proof: You're Being Marketed To Every Day
 * ========================================================================== */
const DAY_MOMENTS = [
  {
    id: 'breakfast',
    time: '8:00 AM · Breakfast',
    icon: Coffee,
    moment: 'You laugh at a 15-second reel about "Monday sleepiness" from a local cafe you never heard of.',
    stage: 'COLD',
    stageColor: '#2563EB',
    why: 'Zero selling — just a relatable hook so a stranger stops scrolling and remembers the name.',
  },
  {
    id: 'lunch',
    time: '12:30 PM · Lunch Break',
    icon: Utensils,
    moment: 'You save a free carousel: "3 ways to brew smoother iced coffee at home" or a free CV checklist.',
    stage: 'WARM',
    stageColor: '#D97706',
    why: 'Helpful proof builds trust. You quietly think: "These people actually know their stuff."',
  },
  {
    id: 'night',
    time: '8:30 PM · On the Couch',
    icon: Moon,
    moment: 'You see: "Weekend 2-for-1 Iced Latte — message us to reserve before Friday 5 PM."',
    stage: 'HOT',
    stageColor: '#DC2626',
    why: 'You already know and trust them — now one clear offer turns curiosity into a real sale.',
  },
] as const;

function EverydayProofLab({ baseUrl }: { baseUrl?: string }) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({ breakfast: true });

  const toggle = (id: string) => setRevealed((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="m4-split-layout">
      <div className="m4-main-col">
        {/* Crisp SVG Day Timeline Connector */}
        <div className="m4-timeline-bar" aria-hidden="true">
          <span>Morning</span>
          <div className="m4-timeline-line" />
          <span>Noon</span>
          <div className="m4-timeline-line" />
          <span>Night</span>
        </div>

        <div className="m4-three-col">
          {DAY_MOMENTS.map((m) => {
            const IconComp = m.icon;
            const isOpen = Boolean(revealed[m.id]);
            return (
              <button
                key={m.id}
                type="button"
                className={`m4-glass-card m4-day-card ${isOpen ? 'is-revealed' : ''}`}
                onClick={() => toggle(m.id)}
                style={{ '--m4-accent': m.stageColor } as React.CSSProperties}
              >
                <div className="m4-day-time">
                  <IconComp size={15} />
                  <span>{m.time}</span>
                </div>
                <p className="m4-card-desc">{m.moment}</p>
                {isOpen ? (
                  <div className="m4-day-reveal">
                    <span className="m4-stage-chip" style={{ backgroundColor: m.stageColor }}>
                      {m.stage} CONTENT
                    </span>
                    <p className="m4-day-why">{m.why}</p>
                  </div>
                ) : (
                  <div className="m4-limit-locked">
                    <Eye size={14} />
                    <span>Click to reveal stage</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-coffee-alpha.png"
        alt="Jo-Ed sipping coffee and spotting daily marketing"
        pillText="Now you see the playbook"
        pillTone="warning"
        accentColor="#D97706"
        size="sm"
      />
    </div>
  );
}

/* ============================================================================
 * SLIDE 10 — Live Interactive Demo: 1 Goal -> Cold, Warm & Hot Content (CRIT)
 * ========================================================================== */
const DEMO_SCENARIOS = {
  cafe: {
    label: 'Local Cafe',
    goal: 'Sell more weekday morning iced lattes ($2.50)',
    stages: {
      cold: {
        crit: 'C: Phnom Penh cafe near offices. R: Funny short-form writer. I: Ask 3 vibe questions. T: Write a 15-sec hook.',
        draft: `"POV: It's 9:05 AM and your brain still hasn't booted up. Here's the 2-minute fix across the street."`,
        humanFix: 'Checked real street landmark + swapped stiff slang for warm local tone.',
      },
      warm: {
        crit: 'C: Coffee lovers who hate watery iced coffee. R: Friendly barista. I: Ask 3 bean facts. T: Write 3 quick tips.',
        draft: '"Why cafe iced lattes taste richer: 1) Fresh double shot 2) Cold milk poured slow 3) Zero cheap syrup."',
        humanFix: 'Verified we actually use fresh double shots + added our real photo.',
      },
      hot: {
        crit: 'C: Followers near BKK1. R: Local promo writer. I: Ask promo hours & price. T: Write 1 clear booking post.',
        draft: `"Weekday Morning Deal: Iced Latte + Croissant for $4.00 before 10 AM. Message us 'MORNING' to skip the line."`,
        humanFix: 'Double-checked $4.00 bundle price and 10 AM cutoff with cashier.',
      },
    },
  },
  career: {
    label: 'Career / Freelancer',
    goal: 'Land interviews or freelance clients on LinkedIn',
    stages: {
      cold: {
        crit: 'C: Marketing pro in Manila/PP. R: Honest LinkedIn coach. I: Ask 3 real mistakes. T: Write 1 relatable hook.',
        draft: '"I used to send 30 identical CVs and hear crickets. Changing one 3-line habit got me 4 replies in a week."',
        humanFix: 'Replaced numbers with my exact real count so nothing is exaggerated.',
      },
      warm: {
        crit: 'C: Hiring managers looking for organized marketers. R: Practical peer. I: Ask 3 workflow steps. T: Share a mini case study.',
        draft: '"How I turn a messy 1-hour client call into a clean 1-page action plan in 10 minutes (with a 3-step human check)."',
        humanFix: 'Removed real client name to keep private work info 100% safe.',
      },
      hot: {
        crit: 'C: Ready for 2 freelance slots or full-time role. R: Direct career writer. I: Ask top 2 skills. T: Write 1 clear CTA.',
        draft: `"I have 2 open spots this month for small brands needing clean social content + weekly reporting. DM 'PLAN' for my 1-page sheet."`,
        humanFix: 'Confirmed my real availability and attached my live portfolio link.',
      },
    },
  },
  clinic: {
    label: 'Clinic / Service',
    goal: 'Fill weekday dental cleaning appointments',
    stages: {
      cold: {
        crit: 'C: Friendly family dental clinic. R: Calm health educator. I: Ask 3 common fears. T: Write 1 gentle myth-buster.',
        draft: `"Waiting until a tooth hurts usually costs 5x more than a quick 30-minute checkup. Here's what happens inside."`,
        humanFix: 'Checked claim with dentist so we never give risky medical advice.',
      },
      warm: {
        crit: 'C: Nervous first-time patients. R: Warm clinic host. I: Ask 3 comfort steps. T: Write a reassuring walkthrough.',
        draft: '"Scared of dental cleanings? We explain every step first, pause anytime you raise a hand, and finish in 30 minutes."',
        humanFix: 'Confirmed actual 30-minute slot timing with front desk team.',
      },
      hot: {
        crit: 'C: Local families on Facebook/Telegram. R: Front desk coordinator. I: Ask price & booking link. T: Write 1 booking post.',
        draft: '"4 weekday cleaning slots open this Thursday ($25 full check + polish). Tap Message to pick your time — no deposit needed."',
        humanFix: 'Verified exact $25 price and Thursday open slots before posting.',
      },
    },
  },
} as const;

type ScenarioKey = keyof typeof DEMO_SCENARIOS;
type StageKey = 'cold' | 'warm' | 'hot';

function LiveDemoLab({ baseUrl }: { baseUrl?: string }) {
  const [scenario, setScenario] = useState<ScenarioKey>('cafe');
  const [stage, setStage] = useState<StageKey>('cold');
  const [copiedDemo, setCopiedDemo] = useState<string | null>(null);

  const scen = DEMO_SCENARIOS[scenario];
  const out = scen.stages[stage];
  const demoKey = `${scenario}-${stage}`;

  const handleCopyDemoCrit = async () => {
    const formatted = out.crit
      .replace(/^C:\s*/, 'Context: ')
      .replace(/\s+R:\s*/, '\nRole: ')
      .replace(/\s+I:\s*/, '\nInterview: ')
      .replace(/\s+T:\s*/, '\nTask: ');
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // Fallback ignored in non-HTTPS contexts
    }
    setCopiedDemo(demoKey);
    setTimeout(() => setCopiedDemo(null), 1800);
  };

  return (
    <div className="m4-split-layout">
      <div className="m4-main-col">
        {/* Row 1: Scenario Picker + Stage Picker */}
        <div className="m4-demo-controls">
          <div className="m4-tab-bar" role="tablist" aria-label="Choose scenario">
            {(Object.keys(DEMO_SCENARIOS) as ScenarioKey[]).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={scenario === k}
                className={`m4-tab-btn ${scenario === k ? 'is-active' : ''}`}
                onClick={() => setScenario(k)}
              >
                <span>{DEMO_SCENARIOS[k].label}</span>
              </button>
            ))}
          </div>

          <div className="m4-stage-pills" role="tablist" aria-label="Choose funnel stage">
            {(['cold', 'warm', 'hot'] as StageKey[]).map((st) => (
              <button
                key={st}
                type="button"
                role="tab"
                aria-selected={stage === st}
                className={`m4-stage-btn m4-stage-btn--${st} ${stage === st ? 'is-active' : ''}`}
                onClick={() => setStage(st)}
              >
                {st.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Live Output Stack */}
        <div className="m4-demo-goal">
          <strong>Goal:</strong> {scen.goal}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={demoKey}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="m4-demo-cards"
          >
            <div className="m4-glass-card m4-demo-box">
              <div className="m4-demo-box-head">
                <span className="m4-mini-lbl">1. CRIT Prompt ({stage.toUpperCase()})</span>
                <button
                  type="button"
                  className="m4-copy-btn"
                  onClick={handleCopyDemoCrit}
                  aria-label={`Copy CRIT prompt for ${scen.label} ${stage}`}
                >
                  {copiedDemo === demoKey ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedDemo === demoKey ? 'Copied!' : 'Copy CRIT Prompt'}</span>
                </button>
              </div>
              <p className="m4-card-desc">{out.crit}</p>
            </div>
            <div className="m4-glass-card m4-demo-box m4-demo-box--draft">
              <span className="m4-mini-lbl">2. AI 80% Draft</span>
              <p className="m4-draft-text">{out.draft}</p>
            </div>
            <div className="m4-glass-card m4-demo-box m4-demo-box--human">
              <span className="m4-mini-lbl"><ShieldCheck size={13} /> 3. Human 20% Check</span>
              <p className="m4-card-desc">{out.humanFix}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-sprint-alpha.png"
        alt="Jo-Ed sprinting through a live CRIT demo"
        pillText="1 Goal → 3 Funnel Posts"
        pillTone="accent"
        accentColor="#2563EB"
        size="sm"
      />
    </div>
  );
}

/* ============================================================================
 * SLIDE 11 — Open Q&A (4 Clickable Beginner Questions)
 * ========================================================================== */
const QA_ITEMS = [
  {
    q: 'Do I need to pay for AI?',
    a: 'No! Start with the free versions of Gemini, ChatGPT, or Claude. Only pay later when you hit daily limits on real paid work.',
  },
  {
    q: 'Will AI replace my job?',
    a: 'AI replaces copy-paste habits, not human judgment. People who know how to guide and fact-check AI become way more valuable.',
  },
  {
    q: 'How do I stop sounding like a robot?',
    a: `Use CRIT, ask for "short Grade-6 English," and read the draft out loud. If you wouldn't say it to a friend, cut it.`,
  },
  {
    q: 'What should I practice tonight?',
    a: 'Pick 1 real task (an email, CV bullet, or social post) and run it through CRIT with "Ask me 3 questions first."',
  },
] as const;

function QaDeckLab({ baseUrl }: { baseUrl?: string }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="m4-split-layout">
      <div className="m4-main-col">
        <div className="m4-qa-grid">
          {QA_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <button
                key={item.q}
                type="button"
                className={`m4-glass-card m4-qa-card ${isOpen ? 'is-open' : ''}`}
                onClick={() => setOpenIdx(idx)}
              >
                <div className="m4-qa-q">
                  <MessageSquare size={15} />
                  <span>{item.q}</span>
                </div>
                {isOpen && <p className="m4-qa-a">{item.a}</p>}
              </button>
            );
          })}
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-qa-listen-alpha.png"
        alt="Jo-Ed listening closely for live Q&A"
        pillText="Drop questions in chat"
        pillTone="accent"
        accentColor="#2563EB"
      />
    </div>
  );
}

/* ============================================================================
 * SLIDE 12 — Free Take-Home CRIT Cheat Sheet & Next Step (Finale)
 * ========================================================================== */
const CRIT_COPY_TEXT = `CRIT PROMPT TEMPLATE (Copy & Fill In)
Context: [Who you are, your business/role, and your audience]
Role: Act as a [clear expert role] who writes in plain, warm English.
Interview: Before you write, ask me 3 quick questions so you don't guess.
Task: Then give me [exact format, length, and goal].`;

const FUNNEL_COPY_TEXT = `COLD / WARM / HOT CONTENT PLANNER
1. COLD (Strangers): 1 relatable hook or fun problem post (zero hard sell).
2. WARM (Curious): 1 helpful tip, mini-guide, or real proof post.
3. HOT (Ready): 1 clear offer with exact price, deadline, and how to message/book.
+ HUMAN 20% CHECK: Verify facts, sound like yourself, zero private info.`;

function CheatsheetFinaleLab({
  baseUrl,
  labConfig,
}: {
  baseUrl?: string;
  labConfig?: Record<string, any>;
}) {
  const [copiedKey, setCopiedKey] = useState<'crit' | 'funnel' | null>(null);

  const handleCopy = async (key: 'crit' | 'funnel', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored in non-HTTPS contexts
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const examPortalUrl = labConfig?.examPortalUrl || '../module/module-04/';
  const printUrl = labConfig?.printUrl || '../module/module-04/print/';
  const pdfDownloadUrl = joinBase(baseUrl, '/downloads/CBS-Complete-AI-Prompting-Pack.pdf');

  return (
    <div className="m4-finale-grid">
      <div className="m4-main-col">
        <div className="m4-finale-head">
          <span className="m4-pill-tag">12 — Take-Home Pack &amp; Next Step</span>
          <h1 className="m4-finale-title">Grab your free CRIT Cheat Sheet &amp; start tonight</h1>
          <p className="m4-finale-lead">
            Download your 12-page Everyday AI Prompting Pack PDF (10 full tracks), or copy both quick templates below.
          </p>
        </div>

        <div className="m4-copy-grid">
          <div className="m4-glass-card m4-copy-card">
            <div className="m4-copy-head">
              <div className="m4-card-title">1-Minute CRIT Prompt Template</div>
              <button
                type="button"
                className="m4-copy-btn"
                onClick={() => handleCopy('crit', CRIT_COPY_TEXT)}
              >
                {copiedKey === 'crit' ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedKey === 'crit' ? 'Copied!' : 'Copy CRIT'}</span>
              </button>
            </div>
            <p className="m4-card-desc">
              Context + Role + Interview ("Ask me 3 questions") + Task. Works for text, images, and work.
            </p>
          </div>

          <div className="m4-glass-card m4-copy-card">
            <div className="m4-copy-head">
              <div className="m4-card-title">Cold / Warm / Hot Planner</div>
              <button
                type="button"
                className="m4-copy-btn"
                onClick={() => handleCopy('funnel', FUNNEL_COPY_TEXT)}
              >
                {copiedKey === 'funnel' ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedKey === 'funnel' ? 'Copied!' : 'Copy Planner'}</span>
              </button>
            </div>
            <p className="m4-card-desc">
              Turn 1 product or career goal into 3 stage-matched posts + your 20% Human Check.
            </p>
          </div>
        </div>

        <div className="row-wrap" style={{ paddingTop: '0.2rem' }}>
          <a
            href={pdfDownloadUrl}
            download="CBS-Complete-AI-Prompting-Pack.pdf"
            className="btn btn-primary"
          >
            <Download size={16} />
            <span>Download Full Prompting Pack (PDF)</span>
          </a>
          <a href={examPortalUrl} className="btn">
            <Award size={16} />
            <span>Quiz &amp; Certificate</span>
          </a>
          <a href={printUrl} className="btn">
            <Printer size={16} />
            <span>Study Sheet</span>
          </a>
          <button type="button" className="btn btn-ghost" data-jump-to="0">
            <RotateCcw size={16} />
            <span>Restart</span>
          </button>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-launch-alpha.png"
        alt="Jo-Ed celebrating workshop completion with laptop and rocket"
        pillText="You're ready to build!"
        pillTone="success"
        accentColor="#16A34A"
        size="lg"
      />
    </div>
  );
}

export default function Module04DeckIsland({ kind, baseUrl, labConfig }: IslandProps) {
  switch (kind) {
    case 'm4-cover-parallax':
      return <CoverParallax baseUrl={baseUrl} />;
    case 'm4-use-cases':
      return <UseCasesLab baseUrl={baseUrl} />;
    case 'm4-tool-picker':
      return <ToolPickerLab baseUrl={baseUrl} />;
    case 'm4-limitations':
      return <LimitationsLab baseUrl={baseUrl} />;
    case 'm4-human-8020':
      return <Human8020Lab baseUrl={baseUrl} />;
    case 'm4-crit-method':
      return <CritMethodLab baseUrl={baseUrl} />;
    case 'm4-crit-vs-bad':
      return <CritVsBadLab baseUrl={baseUrl} />;
    case 'm4-funnel-101':
      return <Funnel101Lab baseUrl={baseUrl} />;
    case 'm4-everyday-proof':
      return <EverydayProofLab baseUrl={baseUrl} />;
    case 'm4-live-demo':
      return <LiveDemoLab baseUrl={baseUrl} />;
    case 'm4-qa-deck':
      return <QaDeckLab baseUrl={baseUrl} />;
    case 'm4-cheatsheet-finale':
      return <CheatsheetFinaleLab baseUrl={baseUrl} labConfig={labConfig} />;
    default:
      return null;
  }
}
