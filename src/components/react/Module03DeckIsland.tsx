import React, { useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import {
  AlertTriangle,
  Bot,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  FileText,
  Layers,
  MessageSquare,
  Play,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  XCircle,
} from 'lucide-react';

interface IslandProps {
  kind: string;
  baseUrl: string;
  labConfig?: Record<string, any>;
}

function joinBase(baseUrl: string, path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (typeof window !== 'undefined') {
    const offlineMap = (window as unknown as { __CBS_OFFLINE_IMAGES?: Record<string, string> }).__CBS_OFFLINE_IMAGES;
    if (offlineMap && offlineMap[cleanPath]) {
      return offlineMap[cleanPath];
    }
  }
  const cleanBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  if (cleanBase && cleanPath.startsWith(cleanBase + '/')) return cleanPath;
  return `${cleanBase}${cleanPath}` || '/';
}

function CopyButton({ text, label = 'Copy prompt' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      });
    }
  };

  return (
    <button type="button" className="rl-btn rl-btn-primary" onClick={handleCopy}>
      {copied ? <Check size={14} /> : <Copy size={14} />}
      <span>{copied ? 'Copied!' : label}</span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* S01: 3-Layer Hero Parallax with New Joed Wave + Coffee Pose                */
/* -------------------------------------------------------------------------- */
function HeroParallax({ baseUrl }: { baseUrl: string }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 18, y: ny * 14 });
  };

  return (
    <div
      className="rl-hero-stage"
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      aria-label="Interactive 3-layer host showcase"
    >
      <motion.div
        className="rl-hero-float"
        style={{ insetBlockStart: '1rem', insetInlineStart: '1rem', zIndex: 3 }}
        animate={{ x: tilt.x * -0.8, y: tilt.y * -0.8 }}
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
      >
        <ShieldCheck size={15} color="var(--success)" />
        <span>Human-Checked 80/20</span>
      </motion.div>

      <motion.div
        className="rl-hero-float"
        style={{ insetBlockEnd: '1rem', insetInlineStart: '1rem', zIndex: 3 }}
        animate={{ x: tilt.x * 0.6, y: tilt.y * 0.6 }}
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
      >
        <Layers size={15} color="var(--accent)" />
        <span>Zero AI Slop</span>
      </motion.div>

      <motion.div
        className="rl-hero-float"
        style={{ insetBlockStart: '1.4rem', insetInlineEnd: '1rem', zIndex: 3 }}
        animate={{ x: tilt.x * 1.1, y: tilt.y * -0.6 }}
        transition={{ type: 'spring', stiffness: 160, damping: 20 }}
      >
        <Bot size={15} color="var(--accent)" />
        <span>Safe Agent Workflows</span>
      </motion.div>

      <motion.img
        src={joinBase(baseUrl, '/images/module-03/comic-cover-owner-robot.jpg')}
        alt="Calm small-business owner sipping coffee while an eager little robot offers a chaotic pile of megaphone flyers"
        className="rl-hero-avatar"
        initial={{ opacity: 0, y: 14, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1, x: tilt.x * 0.35 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S02: Joed AI Journey Timeline Scrubber (Nov 2022 -> Mar 2023 -> 2026+)     */
/* -------------------------------------------------------------------------- */
function TimelineScrubber({ baseUrl }: { baseUrl: string }) {
  const milestones = [
    {
      era: 'Nov 30, 2022',
      tag: 'ChatGPT Launch',
      title: 'Curious marketer, Day 1 tester',
      body: 'I started testing prompts the week ChatGPT launched. Fast drafts felt magical—until generic clichés sounded like a robot wrote them.',
      lesson: 'Lesson 1: Speed without your own brand facts just makes faster noise.',
      tone: 'accent',
    },
    {
      era: 'Mar 21, 2023',
      tag: 'Google Bard Launch',
      title: 'Comparing tools in real campaigns',
      body: 'When Google Bard opened to the public, I tested live search and campaign angles side-by-side in my daily digital marketing work.',
      lesson: 'Lesson 2: Tools change every month; clear briefs and fact-checking never expire.',
      tone: 'accent',
    },
    {
      era: '2024 – 2025',
      tag: 'The AI Slop Flood',
      title: 'Feeds filled with plastic ads',
      body: 'Everyone pushed 1-click AI captions and glossy plastic photos. Customers learned to spot fake AI in half a second—and stopped trusting it.',
      lesson: 'Lesson 3: Looking cheap with AI hurts more than posting less.',
      tone: 'danger',
    },
    {
      era: '2026 & Beyond',
      tag: 'Human-Checked Agents',
      title: 'Taste + repeatable workflows',
      body: 'Today I build lightweight workflows and AI agents for businesses—where AI prepares the 80% draft and a human still clicks Approve.',
      lesson: 'Lesson 4: You do not need to be a coder—you need a repeatable system.',
      tone: 'success',
    },
  ];

  const [active, setActive] = useState(0);
  const item = milestones[active];

  return (
    <div className="rl-grid-2">
      <div className="rl-card">
        <div className="rl-pill-row" role="tablist" aria-label="AI timeline eras">
          {milestones.map((m, idx) => (
            <button
              key={m.era}
              type="button"
              role="tab"
              className="rl-pill-btn"
              aria-selected={active === idx}
              onClick={() => setActive(idx)}
            >
              <span>{m.era}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.era}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
          >
            <span className="rl-badge" data-tone={item.tone}>
              {item.tag}
            </span>
            <h3 style={{ margin: 0, fontSize: 'var(--text-h3)', fontFamily: 'var(--font-display)' }}>
              {item.title}
            </h3>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: 'var(--text-sm)' }}>
              {item.body}
            </p>
            <div className="rl-card-subtle" style={{ fontWeight: 600, fontSize: 'var(--text-xs)' }}>
              {item.lesson}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="rl-cutout-stage">
        <motion.img
          key={active}
          src={joinBase(baseUrl, '/images/brand/jo-ed/joed-cover-alpha.png')}
          alt="Jo-Ed working calmly at his desk with laptop and coffee"
          initial={{ opacity: 0.7, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S03: Slop-O-Meter Slider + Comedic Plastic Burger Cloche                   */
/* -------------------------------------------------------------------------- */
function SlopMeter({ baseUrl }: { baseUrl: string }) {
  const [care, setCare] = useState(15);

  const stage =
    care < 40
      ? {
          badge: '1-Click AI Slop',
          tone: 'danger',
          copy: '"Elevate your culinary journey today! Indulge in revolutionary burger synergy crafted to unlock next-level flavor excellence."',
          verdict: 'Fancy wrapper, plastic insides. Customers scroll away in 0.8 seconds.',
        }
      : care < 75
        ? {
            badge: 'Half-Edited Draft',
            tone: 'warning',
            copy: '"Try our tasty cheeseburger combo! Freshly grilled daily with melted cheddar and crisp greens. Visit us today!"',
            verdict: 'Readable, but still missing real prices, hours, and local proof.',
          }
        : {
            badge: 'Human-Crafted Trust',
            tone: 'success',
            copy: '"Smashed double beef burger off the grill from 11 AM — $6.50 with fries. Walk in on Street 240 or tap to pre-order."',
            verdict: 'Real price, real time, zero buzzwords. Feels honest before the first bite.',
          };

  return (
    <div className="rl-grid-2">
      <div className="rl-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <span className="rl-badge" data-tone={stage.tone}>
            {stage.badge}
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', fontWeight: 700 }}>
            Human Care: {care}%
          </span>
        </div>

        <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
          <span>Drag from 1-Click Prompt to Human-Checked Copy</span>
          <input
            type="range"
            min={0}
            max={100}
            value={care}
            onChange={(e) => setCare(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent)' }}
          />
        </label>

        <motion.div
          key={stage.badge}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rl-card-subtle"
          style={{ fontSize: 'var(--text-sm)', lineHeight: 1.5, color: 'var(--ink-primary)' }}
        >
          {stage.copy}
        </motion.div>

        <p style={{ margin: 0, fontSize: 'var(--text-xs)', color: 'var(--ink-secondary)', fontWeight: 600 }}>
          {stage.verdict}
        </p>
      </div>

      <div className="rl-media-box">
        <motion.img
          src={joinBase(baseUrl, '/images/module-03/comic-slop-burger.jpg')}
          alt="Robot waiter in a tuxedo proudly lifting a cloche over a glowing neon-plastic burger while a diner looks horrified"
          animate={{ scale: care < 40 ? 1.03 : 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S04: 6-Finger Storefront Reputation Lens (Interactive SVG + Thought Pins)  */
/* -------------------------------------------------------------------------- */
function ReputationLens() {
  const hotspots = [
    {
      id: 0,
      top: '44%',
      left: '36%',
      label: 'The 6-Finger Mannequin',
      thought: '"Wait... why does that hand have six fingers holding a mug upside down?"',
      impact: 'Instant distraction: the customer focuses on the glitch, not your product.',
    },
    {
      id: 1,
      top: '28%',
      left: '64%',
      label: 'The Shiny Plastic Gloss',
      thought: '"Everything in this promo looks fake. Is this even a real local shop?"',
      impact: 'Trust penalty: fake visuals make real shops look like scam pages.',
    },
    {
      id: 2,
      top: '74%',
      left: '74%',
      label: 'The Silent Walk-Past',
      thought: '"If they were too lazy to check their ad, how sloppy is their service?"',
      impact: 'Hidden cost: buyers never complain—they just quietly buy from your competitor.',
    },
  ];

  const [selected, setSelected] = useState(0);
  const current = hotspots[selected];

  return (
    <div className="rl-grid-2">
      <div className="rl-media-box" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <svg viewBox="0 0 640 400" style={{ width: '100%', height: '100%', display: 'block' }} role="img" aria-label="Storefront display window showing a 6-fingered mannequin holding an upside-down mug">
          {/* Sky & sidewalk */}
          <rect width="640" height="310" fill="#EEF2F8" />
          <rect y="310" width="640" height="90" fill="#E2E8F0" />
          {/* Boutique facade */}
          <rect x="60" y="34" width="380" height="276" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" />
          <rect x="86" y="64" width="328" height="218" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="3" />
          {/* Blank sign bar (zero text) */}
          <rect x="130" y="42" width="240" height="14" rx="7" fill="#0F172A" opacity="0.16" />
          {/* Mannequin bust */}
          <ellipse cx="220" cy="242" rx="44" ry="48" fill="#0F172A" opacity="0.86" />
          <circle cx="220" cy="158" r="28" fill="#CBD5E1" />
          {/* 6-fingered awkward hand */}
          <path d="M250 220 C272 210, 286 196, 294 180" stroke="#0F172A" strokeWidth="10" strokeLinecap="round" fill="none" />
          <g fill="#FDE68A" stroke="#0F172A" strokeWidth="2.5">
            <rect x="282" y="160" width="7" height="22" rx="3" transform="rotate(-24 282 160)" />
            <rect x="291" y="154" width="7" height="24" rx="3" transform="rotate(-12 291 154)" />
            <rect x="300" y="152" width="7" height="25" rx="3" />
            <rect x="309" y="154" width="7" height="24" rx="3" transform="rotate(10 309 154)" />
            <rect x="318" y="159" width="7" height="22" rx="3" transform="rotate(20 318 159)" />
            <rect x="326" y="167" width="7" height="19" rx="3" transform="rotate(32 326 167)" />
          </g>
          {/* Upside down mug dripping */}
          <rect x="294" y="114" width="34" height="36" rx="5" fill="#DC2626" />
          <path d="M328 124 C340 124, 340 140, 328 140" stroke="#DC2626" strokeWidth="4" fill="none" />
          <circle cx="310" cy="156" r="3" fill="#78350F" />
          <circle cx="314" cy="168" r="2.5" fill="#78350F" />
          {/* Passerby walking away */}
          <circle cx="520" cy="175" r="20" fill="#475569" />
          <path d="M495 202 C495 196, 545 196, 545 202 L552 295 L488 295 Z" fill="#2563EB" />
          <path d="M506 295 L498 348 M534 295 L548 348" stroke="#0F172A" strokeWidth="9" strokeLinecap="round" />
        </svg>

        {hotspots.map((h) => (
          <button
            key={h.id}
            type="button"
            className="rl-hotspot-btn"
            style={{ top: h.top, left: h.left }}
            aria-pressed={selected === h.id}
            aria-label={`Inspect ${h.label}`}
            onClick={() => setSelected(h.id)}
          >
            {h.id + 1}
          </button>
        ))}
      </div>

      <div className="rl-card">
        <span className="rl-badge" data-tone="danger">
          <Eye size={13} />
          <span>Click pins 1, 2, 3 on the storefront</span>
        </span>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
          >
            <h3 style={{ margin: 0, fontSize: 'var(--text-h3)', fontFamily: 'var(--font-display)' }}>
              {current.label}
            </h3>
            <div className="rl-card-subtle" style={{ fontSize: 'var(--text-base)', fontWeight: 600 }}>
              {current.thought}
            </div>
            <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)' }}>
              {current.impact}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S06: Is AI Bad? Toggle (Raw AI Bot Chaos vs Calm Chef + AI)                */
/* -------------------------------------------------------------------------- */
function ChefToggle({ baseUrl }: { baseUrl: string }) {
  const [chefMode, setChefMode] = useState(false);

  return (
    <div className="rl-grid-2">
      <div className="rl-card">
        <div className="rl-pill-row">
          <button
            type="button"
            className="rl-pill-btn"
            aria-pressed={!chefMode}
            onClick={() => setChefMode(false)}
          >
            <AlertTriangle size={14} />
            <span>Unchecked Bot Mode</span>
          </button>
          <button
            type="button"
            className="rl-pill-btn"
            aria-pressed={chefMode}
            onClick={() => setChefMode(true)}
          >
            <UserCheck size={14} />
            <span>Chef + AI Mode</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={String(chefMode)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
          >
            <span className="rl-badge" data-tone={chefMode ? 'success' : 'danger'}>
              {chefMode ? 'AI assists, human plates the dish' : 'Robot dumps ketchup everywhere'}
            </span>
            <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)' }}>
              {chefMode
                ? 'AI preps ingredients fast (ideas, rough drafts, resizing). You decide the portion, check every fact, and serve only what matches your brand.'
                : 'AI wants to impress you with extra adjectives, fake claims, and loud visuals. Publish raw output and your brand pays the price.'}
            </p>
            <div className="rl-card-subtle" style={{ fontSize: 'var(--text-xs)', fontWeight: 600 }}>
              {chefMode
                ? 'Rule: Keep the speed of the helper-bot. Never give away the chef’s final approval.'
                : 'Warning: Your customer does not blame the AI tool—they blame your business.'}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="rl-cutout-stage">
        <motion.img
          src={joinBase(baseUrl, '/images/brand/jo-ed/joed-chef-bot-alpha.png')}
          alt="Jo-Ed calmly garnishing a sandwich while a cheerful little robot sprays ketchup bottles"
          animate={{ scale: chefMode ? 1.03 : 0.98 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S07: 80/20 Human-Checking Gate Simulator                                   */
/* -------------------------------------------------------------------------- */
function HumanGate8020({ baseUrl }: { baseUrl: string }) {
  const [humanChecked, setHumanChecked] = useState(false);

  return (
    <div className="rl-grid-2">
      <div className="rl-card">
        <span className="rl-badge" data-tone={humanChecked ? 'success' : 'warning'}>
          {humanChecked ? '100% Ready to Publish' : '80% AI Draft — Blocked at Gate'}
        </span>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-xs)', fontWeight: 700 }}>
            <span>Workflow Progress</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>{humanChecked ? '100%' : '80%'}</span>
          </div>
          <div style={{ height: '0.85rem', borderRadius: 'var(--radius-pill)', backgroundColor: 'var(--bg-subtle)', overflow: 'hidden', border: '1px solid var(--border)' }}>
            <motion.div
              style={{
                height: '100%',
                transformOrigin: 'left center',
                backgroundColor: humanChecked ? 'var(--success)' : 'var(--accent)',
              }}
              animate={{ scaleX: humanChecked ? 1 : 0.8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        <div className="rl-card-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: 'var(--text-xs)' }}>
          <div><strong>80% AI Heavy Lifting:</strong> Brainstorm angles, first draft, outline, resizing.</div>
          <div><strong>20% Human Value:</strong> Fact-check prices, cut buzzwords, match real brand voice.</div>
        </div>

        <button
          type="button"
          className={humanChecked ? 'rl-btn rl-btn-success' : 'rl-btn rl-btn-primary'}
          onClick={() => setHumanChecked((v) => !v)}
        >
          {humanChecked ? <ShieldCheck size={15} /> : <UserCheck size={15} />}
          <span>{humanChecked ? 'Verified by Human (Click to Reset)' : 'Apply 20% Human Check Now'}</span>
        </button>
      </div>

      <div className="rl-cutout-stage">
        <motion.img
          src={joinBase(baseUrl, '/images/module-03/comic-human-check-poster.jpg')}
          alt="Proud robot holding a crooked poster while a calm shop owner raises a stop hand with a clipboard"
          animate={{ scale: humanChecked ? 1.04 : 0.97 }}
          transition={{ duration: 0.25 }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S08: Safe Delegation Matrix (Where to Use AI vs Human Must Lead)           */
/* -------------------------------------------------------------------------- */
function DelegationMatrix() {
  const tracks = [
    {
      name: 'Social Copy',
      aiDoes: ['Brainstorm 10 hook ideas', 'Turn voice notes into structured drafts', 'Trim long captions to 50 words'],
      humanMust: ['Verify exact prices, dates, and promo rules', 'Delete robotic buzzwords ("elevate", "synergy")', 'Approve final tone so it sounds like you'],
    },
    {
      name: 'Ad Creative',
      aiDoes: ['Suggest 3 distinct audience angles', 'Generate background mood plates (zero text)', 'Summarize ad performance spreadsheets'],
      humanMust: ['Design text overlays in crisp HTML/Canva', 'Check ad platform policy compliance', 'Pick the real offer and landing link'],
    },
    {
      name: 'Product Photos',
      aiDoes: ['Clean up messy backgrounds cleanly', 'Generate simple lifestyle scene backdrops', 'Suggest natural 35mm framing ideas'],
      humanMust: ['Never fake your actual food, product, or clinic', 'Check hands, logos, and packaging accuracy', 'Keep real texture—zero plastic neon gloss'],
    },
    {
      name: 'Customer Replies',
      aiDoes: ['Draft instant answers from your FAQ Fact Sheet', 'Translate inquiries cleanly across languages', 'Tag urgent complaints for priority review'],
      humanMust: ['Approve refunds, bookings, and custom quotes', 'Handle sensitive complaints personally', 'Update the Fact Sheet whenever prices change'],
    },
  ];

  const [tab, setTab] = useState(0);
  const current = tracks[tab];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div className="rl-pill-row" role="tablist" aria-label="Marketing workflows">
        {tracks.map((t, i) => (
          <button
            key={t.name}
            type="button"
            role="tab"
            className="rl-pill-btn"
            aria-selected={tab === i}
            onClick={() => setTab(i)}
          >
            {t.name}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.name}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="rl-grid-2"
        >
          <div className="rl-card" style={{ borderColor: 'var(--accent-border)' }}>
            <span className="rl-badge" data-tone="accent">
              <Bot size={13} />
              <span>AI Handles Well (80%)</span>
            </span>
            <ul style={{ margin: 0, paddingInlineStart: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)' }}>
              {current.aiDoes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="rl-card" style={{ borderColor: 'var(--success-border)' }}>
            <span className="rl-badge" data-tone="success">
              <UserCheck size={13} />
              <span>Human Must Own (20%)</span>
            </span>
            <ul style={{ margin: 0, paddingInlineStart: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: 'var(--text-sm)', color: 'var(--ink-primary)', fontWeight: 500 }}>
              {current.humanMust.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S10: Split Wipe Comparison (Plastic AI Gloss vs 35mm Daylight)             */
/* -------------------------------------------------------------------------- */
function SlopWipe({ baseUrl }: { baseUrl: string }) {
  const [split, setSplit] = useState(50);

  return (
    <div className="rl-grid-2">
      <div className="rl-wipe-wrap">
        <img
          src={joinBase(baseUrl, '/images/brand/jo-ed/ensaymada-35mm.jpg')}
          alt="Warm natural 35mm window-light bakery photograph"
          className="rl-wipe-img"
        />
        <img
          src={joinBase(baseUrl, '/images/brand/jo-ed/bad-ai-slop.jpg')}
          alt="Over-saturated shiny plastic AI render"
          className="rl-wipe-img"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        />
        <div className="rl-wipe-divider" style={{ left: `${split}%` }}>
          <div className="rl-wipe-handle">
            <SlidersHorizontal size={15} />
          </div>
        </div>
        <input
          type="range"
          min={5}
          max={95}
          value={split}
          aria-label="Drag to compare AI slop gloss vs natural 35mm photo"
          onChange={(e) => setSplit(Number(e.target.value))}
          className="rl-wipe-range"
        />
      </div>

      <div className="rl-card">
        <span className="rl-badge" data-tone="accent">Side-by-Side Comparison</span>
        <div className="rl-media-box" style={{ aspectRatio: '16 / 9' }}>
          <img
            src={joinBase(baseUrl, '/images/module-03/comic-images-done-right.jpg')}
            alt="Show-off robot blasting neon lasers at a plastic croissant beside a calm human photographing a real croissant by a sunny window"
          />
        </div>
        <p style={{ margin: 0, fontSize: 'var(--text-xs)', color: 'var(--ink-secondary)' }}>
          Drag the wipe slider on the left: <strong>neon gloss + wax symmetry</strong> screams fake AI, while <strong>soft window light + real crumbs</strong> builds appetite and trust.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S11: Never Bake Text Into AI Images (Cake Squiggles vs Clean Layer)        */
/* -------------------------------------------------------------------------- */
function TypoGlitch({ baseUrl }: { baseUrl: string }) {
  const [cleanLayer, setCleanLayer] = useState(false);

  return (
    <div className="rl-grid-2">
      <div className="rl-media-box">
        <img
          src={joinBase(baseUrl, '/images/module-03/comedic-cake-squiggles.jpg')}
          alt="Proud baker holding a celebration cake covered in colorful garbled frosting squiggles"
        />
        <AnimatePresence>
          {cleanLayer && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              style={{
                position: 'absolute',
                insetInlineStart: '1rem',
                insetBlockEnd: '1rem',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: '0.6rem 0.9rem',
                boxShadow: 'var(--shadow-pop)',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-sm)', color: 'var(--ink-primary)' }}>
                Weekend Custom Cakes — Order 24h Ahead
              </div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', fontWeight: 600 }}>
                Crisp HTML / Canva Text Layer (Zero Typos)
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="rl-card">
        <div className="rl-pill-row">
          <button
            type="button"
            className="rl-pill-btn"
            aria-pressed={!cleanLayer}
            onClick={() => setCleanLayer(false)}
          >
            <XCircle size={14} />
            <span>Baked-In AI Text</span>
          </button>
          <button
            type="button"
            className="rl-pill-btn"
            aria-pressed={cleanLayer}
            onClick={() => setCleanLayer(true)}
          >
            <CheckCircle2 size={14} />
            <span>Zero-Text Image + UI Layer</span>
          </button>
        </div>

        <h3 style={{ margin: 0, fontSize: 'var(--text-h3)', fontFamily: 'var(--font-display)' }}>
          {cleanLayer ? 'Sharp typography you can edit in 2 seconds' : 'Garbled pixels ruin great visuals'}
        </h3>
        <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)' }}>
          {cleanLayer
            ? 'Prompt the AI for a clean photo with negative space and zero words. Put your headline, price, and logo on top in Canva, Figma, or HTML.'
            : 'Even modern image models still melt small letters or misspell brand prices—and you cannot fix a baked typo without regenerating.'}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S12: Interactive 4-Layer Visual Stack Peeler                               */
/* -------------------------------------------------------------------------- */
function LayerPeeler({ baseUrl }: { baseUrl: string }) {
  const [exploded, setExploded] = useState(true);
  const [visible, setVisible] = useState([true, true, true, true]);

  const layers = [
    { name: 'Layer 1 — 35mm Scene Plate', desc: 'Sunlit cafe table with warm bokeh & open space' },
    { name: 'Layer 2 — Real Product / Hero', desc: 'Honest 35mm product shot (zero plastic AI gloss)' },
    { name: 'Layer 3 — Host / Brand Cutout', desc: 'Transparent Jo-Ed PNG cutout for human warmth' },
    { name: 'Layer 4 — Crisp UI Offer & CTA', desc: 'Editable price badge & headline (zero typos)' },
  ];

  const toggleLayer = (idx: number) => {
    setVisible((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="rl-grid-2">
      <div className="rl-peeler-stage">
        <div className="rl-peeler-canvas">
          {visible[0] && (
            <motion.div
              className="rl-layer-plane"
              animate={{
                x: exploded ? -18 : 0,
                y: exploded ? -16 : 0,
                scale: exploded ? 0.94 : 1,
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
              style={{ zIndex: 1 }}
            >
              <img src={joinBase(baseUrl, '/images/module-03/layer-cafe-bg.jpg')} alt="Layer 1: Sunlit wooden cafe table background" />
            </motion.div>
          )}

          {visible[1] && (
            <motion.div
              className="rl-layer-plane"
              animate={{
                x: exploded ? 0 : 0,
                y: exploded ? 0 : 0,
                scale: exploded ? 0.56 : 0.48,
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
              style={{
                zIndex: 2,
                inset: 'auto 38% 8% 8%',
                width: '44%',
                height: '52%',
                borderRadius: 'var(--radius-md)',
              }}
            >
              <img src={joinBase(baseUrl, '/images/brand/jo-ed/ensaymada-35mm.jpg')} alt="Layer 2: Real 35mm product pastry" />
            </motion.div>
          )}

          {visible[2] && (
            <motion.div
              animate={{
                x: exploded ? 14 : 0,
                y: exploded ? 4 : 0,
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
              style={{
                position: 'absolute',
                zIndex: 3,
                insetInlineEnd: '4%',
                insetBlockEnd: '4%',
                height: '76%',
                pointerEvents: 'none',
              }}
            >
              <img
                src={joinBase(baseUrl, '/images/brand/jo-ed/joed-cover-alpha.png')}
                alt="Layer 3: Jo-Ed transparent avatar cutout"
                style={{ height: '100%', width: 'auto', objectFit: 'contain', filter: 'drop-shadow(var(--shadow-cutout))' }}
              />
            </motion.div>
          )}

          {visible[3] && (
            <motion.div
              animate={{
                x: exploded ? 24 : 0,
                y: exploded ? 20 : 0,
              }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
              style={{
                position: 'absolute',
                zIndex: 4,
                insetInlineStart: '6%',
                insetBlockStart: '8%',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: '0.55rem 0.8rem',
                boxShadow: 'var(--shadow-pop)',
                maxWidth: '58%',
              }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-xs)', color: 'var(--ink-primary)' }}>
                Fresh Morning Bake — 7 AM
              </div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent)' }}>
                Order Box of 6 • Clean UI Layer
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="rl-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <span className="rl-badge" data-tone="accent">
            <Layers size={13} />
            <span>Toggle Layers</span>
          </span>
          <button
            type="button"
            className="rl-btn rl-btn-primary"
            onClick={() => setExploded((v) => !v)}
          >
            <span>{exploded ? 'Stack Into Final Ad' : 'Peel Layers Apart'}</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          {layers.map((l, idx) => (
            <button
              key={l.name}
              type="button"
              className="rl-layer-btn"
              aria-pressed={visible[idx]}
              onClick={() => toggleLayer(idx)}
            >
              <div>
                <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700 }}>{l.name}</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>{l.desc}</div>
              </div>
              <span className="rl-badge" data-tone={visible[idx] ? 'success' : 'neutral'}>
                {visible[idx] ? 'ON' : 'OFF'}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S13: Interactive 5-Part Real-Photo Prompt Builder                          */
/* -------------------------------------------------------------------------- */
function PromptBuilder() {
  const subjects = [
    'artisan iced coffee on light oak cafe table',
    'fresh baked pastry on matte ceramic plate',
    'smiling local dental specialist in bright reception',
  ];
  const lights = [
    'soft morning window light, gentle natural shadows',
    'bright overcast daylight, balanced neutral white',
  ];
  const lenses = [
    'shot on 35mm lens, f/2.8 shallow depth of field, authentic grain & real texture',
    '50mm documentary candid framing, crisp natural surfaces',
  ];

  const [subjIdx, setSubjIdx] = useState(0);
  const [lightIdx, setLightIdx] = useState(0);
  const [lensIdx, setLensIdx] = useState(0);

  const builtPrompt = `Candid editorial photograph of ${subjects[subjIdx]}, ${lights[lightIdx]}, ${lenses[lensIdx]}, generous negative space on the left for text overlay. NO neon purple-blue lighting, NO glossy plastic sheen. STRICTLY ZERO text, ZERO letters, ZERO watermarks, ZERO logos.`;

  return (
    <div className="rl-grid-2">
      <div className="rl-card">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <strong style={{ fontSize: 'var(--text-xs)' }}>1. Real Subject</strong>
          <div className="rl-pill-row">
            {['Iced Coffee', 'Bakery Pastry', 'Clinic Reception'].map((label, i) => (
              <button
                key={label}
                type="button"
                className="rl-pill-btn"
                aria-pressed={subjIdx === i}
                onClick={() => setSubjIdx(i)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <strong style={{ fontSize: 'var(--text-xs)' }}>2. Natural Lighting</strong>
          <div className="rl-pill-row">
            {['Morning Window Light', 'Overcast Daylight'].map((label, i) => (
              <button
                key={label}
                type="button"
                className="rl-pill-btn"
                aria-pressed={lightIdx === i}
                onClick={() => setLightIdx(i)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <strong style={{ fontSize: 'var(--text-xs)' }}>3. Camera & Imperfections</strong>
          <div className="rl-pill-row">
            {['35mm Candid Grain', '50mm Documentary'].map((label, i) => (
              <button
                key={label}
                type="button"
                className="rl-pill-btn"
                aria-pressed={lensIdx === i}
                onClick={() => setLensIdx(i)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rl-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
          <span className="rl-badge" data-tone="success">Live 5-Part Recipe</span>
          <CopyButton text={builtPrompt} />
        </div>
        <pre className="rl-code-box">{builtPrompt}</pre>
        <p style={{ margin: 0, fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>
          Includes built-in negative rules: no plastic gloss, no neon glow, and zero text inside pixels.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S14: Chatting vs Agentic Innovation (Tab Juggler vs Joed Agent Chill)      */
/* -------------------------------------------------------------------------- */
function AgentShift({ baseUrl }: { baseUrl: string }) {
  const [agentic, setAgentic] = useState(false);

  return (
    <div className="rl-grid-2">
      <div className="rl-card">
        <div className="rl-pill-row">
          <button
            type="button"
            className="rl-pill-btn"
            aria-pressed={!agentic}
            onClick={() => setAgentic(false)}
          >
            <span>Old Way: Manual Tab Juggling</span>
          </button>
          <button
            type="button"
            className="rl-pill-btn"
            aria-pressed={agentic}
            onClick={() => setAgentic(true)}
          >
            <Sparkles size={14} />
            <span>New Way: Agentic Workflow</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={String(agentic)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
          >
            <span className="rl-badge" data-tone={agentic ? 'success' : 'danger'}>
              {agentic ? 'Goal + Tools + Fact Sheet + Approve Gate' : '1 Prompt = 1 Reply = You Copy-Paste Everything'}
            </span>
            <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)' }}>
              {agentic
                ? 'Just like spreadsheets replaced paper ledgers, simple AI agents will become normal daily tools—handling routine drafts, sorting inquiries, and queuing work for your 1-click sign-off.'
                : 'Chatting in 10 tabs turns you into a human copy-paste bridge. Every week you repeat the same instructions from zero.'}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {!agentic ? (
          <motion.div
            key="juggler"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="rl-media-box"
          >
            <img
              src={joinBase(baseUrl, '/images/module-03/comic-tab-juggler.jpg')}
              alt="Overwhelmed marketer at midnight trapped in a tornado of browser windows and empty coffee mugs"
            />
          </motion.div>
        ) : (
          <motion.div
            key="chill"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="rl-cutout-stage"
          >
            <img
              src={joinBase(baseUrl, '/images/module-03/comic-calm-agent.jpg')}
              alt="Relaxed owner sipping coffee while tidy helper robots line up folders at a green checkmark approval gate"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S15: Live Marketing Agent Pipeline Simulator (With Human Approval Gate)    */
/* -------------------------------------------------------------------------- */
function AgentPipeline() {
  const [step, setStep] = useState(0); // 0=idle, 1=trigger, 2=facts, 3=draft, 4=gate, 5=approved

  const runSimulation = () => {
    setStep(1);
    setTimeout(() => setStep(2), 450);
    setTimeout(() => setStep(3), 900);
    setTimeout(() => setStep(4), 1350);
  };

  const nodes = [
    { id: 1, title: '1. Trigger', desc: 'Customer messages at 9:40 PM: "Open tomorrow? Price for box of 6?"' },
    { id: 2, title: '2. Fact Sheet', desc: 'Agent reads verified doc: Open 7 AM, Box of 6 = $12, zero guessing.' },
    { id: 3, title: '3. Draft Ready', desc: 'Writes friendly 2-line reply + pickup link ready for review.' },
    { id: 4, title: '4. Human Gate', desc: step === 5 ? 'Approved by owner & sent cleanly.' : 'Paused for your 1-click OK.' },
  ];

  return (
    <div className="rl-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span className="rl-badge" data-tone={step === 5 ? 'success' : step === 4 ? 'warning' : 'accent'}>
          {step === 0 && 'Click Run Agent Demo to watch'}
          {step >= 1 && step <= 3 && 'Agent working through steps...'}
          {step === 4 && 'Paused at Human Approval Gate'}
          {step === 5 && 'Verified & Sent!'}
        </span>

        <div className="rl-pill-row">
          <button type="button" className="rl-btn rl-btn-primary" onClick={runSimulation}>
            <Play size={14} />
            <span>{step === 0 ? 'Run Agent Demo' : 'Replay Demo'}</span>
          </button>
          {step === 4 && (
            <button type="button" className="rl-btn rl-btn-success" onClick={() => setStep(5)}>
              <CheckCircle2 size={14} />
              <span>Human Approve &amp; Send</span>
            </button>
          )}
          {step > 0 && (
            <button type="button" className="rl-btn" onClick={() => setStep(0)}>
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="rl-pipeline-row">
        {nodes.map((n) => {
          const state =
            step === 0
              ? 'idle'
              : n.id < step || step === 5
                ? 'done'
                : n.id === 4 && step === 4
                  ? 'gate'
                  : n.id === step
                    ? 'active'
                    : 'idle';

          return (
            <motion.div
              key={n.id}
              className="rl-pipe-node"
              data-state={state}
              animate={{ scale: state === 'active' || state === 'gate' ? 1.02 : 1 }}
              transition={{ duration: 0.2 }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                {n.title}
              </div>
              <p style={{ margin: 0, fontSize: 'var(--text-xs)', color: 'var(--ink-secondary)' }}>
                {n.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S17: Value-Added Q&A Deck with New Joed Listening Pose                     */
/* -------------------------------------------------------------------------- */
function QADeck({ baseUrl }: { baseUrl: string }) {
  const items = [
    {
      q: '"If a stranger sees my last 3 posts for 2 seconds, do they know a real human runs my business?"',
      a: 'Use real shop moments, exact prices, and your actual team or face—even once a week beats 7 plastic stock posts.',
    },
    {
      q: '"Will Google or Facebook penalize AI content?"',
      a: 'Platforms penalize low-value spam and fake claims—not helpful content. Fact-checked, original answers perform well regardless of how you drafted them.',
    },
    {
      q: '"Do I need expensive tools or coding to start using AI agents?"',
      a: 'No. Start with saved system instructions (Skills) + a 1-page Fact Sheet inside ChatGPT, Gemini, or Claude before paying for automation.',
    },
    {
      q: '"What is the #1 thing to fix in my marketing tonight?"',
      a: 'Write your 1-page Business Fact Sheet first. Every good prompt, image brief, and future agent depends on it.',
    },
  ];

  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="rl-grid-2">
      <div className="rl-qa-list">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <button
              key={item.q}
              type="button"
              className="rl-qa-btn"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(idx)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', width: '100%' }}>
                <span style={{ fontWeight: 700, fontSize: 'var(--text-xs)' }}>{item.q}</span>
                <MessageSquare size={14} color={isOpen ? 'var(--accent)' : 'var(--ink-muted)'} />
              </div>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-secondary)', lineHeight: 1.5 }}
                  >
                    {item.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      <div className="rl-cutout-stage">
        <img
          src={joinBase(baseUrl, '/images/brand/jo-ed/joed-qa-listen-alpha.png')}
          alt="Jo-Ed leaning in warmly with headphones tilted to listen to questions"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* S18: Free Take-Home Cheat Sheet, Prompts & Skills Pack                     */
/* -------------------------------------------------------------------------- */
function CheatSheetPack({ baseUrl }: { baseUrl: string }) {
  const tabs = [
    {
      label: 'CRIT Prompt',
      title: 'CRIT Marketing Prompt (Stops Guessing)',
      code: `Context: I run [business] in [city]. Offer: [product + verified price].\nRole: Plain-speaking marketing helper. Grade 5 English. Zero hype words.\nInterview: Ask me 3 short questions first if any price or hour is missing.\nTask: Write 2 short posts (<60 words) with 1 honest detail + 1 clear CTA.`,
    },
    {
      label: 'Skill 1: Fact Sheet',
      title: 'Free Skill — 1-Page Business Fact-Sheet Extractor',
      code: `Turn my messy business notes below into a 1-page Fact Sheet:\n1. Name, Location & Hours\n2. Top 3 Offers & Exact Verified Prices\n3. Top 5 Customer FAQs\n4. Banned Hype Words\n5. Missing Info Marked [NEED TO VERIFY]\nRule: Never invent prices or promises not in my notes.`,
    },
    {
      label: 'Skill 2: Anti-Slop',
      title: 'Free Skill — Anti-Slop Human Copy Editor',
      code: `Rewrite this draft so it sounds like a helpful human neighbor:\n- Cut all robot words (elevate, unleash, synergy, revolutionary, delve).\n- Keep sentences short and concrete.\n- Keep all verified prices, times, and locations untouched.\n- End with 1 low-pressure next step.`,
    },
    {
      label: 'Skill 3: 1-to-5',
      title: 'Free Skill — 1-to-5 Content Repurposer',
      code: `Turn this ONE real customer story or product photo into 5 clean assets:\n1. Short FB/IG caption (<50 words)\n2. 15-sec Reels spoken hook + 3 visual shots\n3. 3-sentence customer email or Telegram note\n4. 1-line Google Business update\n5. 1 inbox FAQ reply\nFlag anything unverified as [CHECK BEFORE POSTING].`,
    },
  ];

  const [tab, setTab] = useState(0);
  const current = tabs[tab];

  return (
    <div className="rl-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div className="rl-pill-row" role="tablist" aria-label="Free prompt and skill tabs">
          {tabs.map((t, idx) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              className="rl-pill-btn"
              aria-selected={tab === idx}
              onClick={() => setTab(idx)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="rl-pill-row">
          <CopyButton text={current.code} label="Copy This Skill" />
          <a
            href={joinBase(baseUrl, '/downloads/CBS-AI-Marketing-Starter-Pack.md')}
            download
            className="rl-btn rl-btn-success"
          >
            <Download size={14} />
            <span>Download Full Cheat Sheet (.md)</span>
          </a>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: 'var(--text-xs)', fontWeight: 700 }}>
        <FileText size={14} color="var(--accent)" />
        <span>{current.title}</span>
      </div>

      <pre className="rl-code-box">{current.code}</pre>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Root Island Dispatcher                                                     */
/* -------------------------------------------------------------------------- */
export default function Module03DeckIsland({ kind, baseUrl, labConfig }: IslandProps) {
  return (
    <MotionConfig reducedMotion="user">
      {kind === 'react-hero-parallax' && <HeroParallax baseUrl={baseUrl} />}
      {kind === 'react-timeline' && <TimelineScrubber baseUrl={baseUrl} />}
      {kind === 'react-slop-meter' && <SlopMeter baseUrl={baseUrl} />}
      {kind === 'react-reputation-lens' && <ReputationLens />}
      {kind === 'react-chef-toggle' && <ChefToggle baseUrl={baseUrl} />}
      {kind === 'react-8020-gate' && <HumanGate8020 baseUrl={baseUrl} />}
      {kind === 'react-delegation-matrix' && <DelegationMatrix />}
      {kind === 'react-slop-wipe' && <SlopWipe baseUrl={baseUrl} />}
      {kind === 'react-typo-glitch' && <TypoGlitch baseUrl={baseUrl} />}
      {kind === 'react-layer-peeler' && <LayerPeeler baseUrl={baseUrl} />}
      {kind === 'react-prompt-builder' && <PromptBuilder />}
      {kind === 'react-agent-shift' && <AgentShift baseUrl={baseUrl} />}
      {kind === 'react-agent-pipeline' && <AgentPipeline />}
      {kind === 'react-qa-deck' && <QADeck baseUrl={baseUrl} />}
      {kind === 'react-cheatsheet-pack' && <CheatSheetPack baseUrl={baseUrl} />}
    </MotionConfig>
  );
}
