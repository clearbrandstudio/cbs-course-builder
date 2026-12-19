import React, { useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  Download,
  HelpCircle,
  MessageSquare,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';

interface IslandProps {
  kind: string;
  baseUrl?: string;
  labConfig?: Record<string, any>;
}

function joinBase(baseUrl: string | undefined, path: string): string {
  const base = (baseUrl || '/').replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

function useCopyState() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copy = async (key: string, text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Clipboard API may be unavailable on non-HTTPS previews; state still flips cleanly
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2200);
  };
  return { copiedKey, copy };
}

function AvatarCutout({
  baseUrl,
  file,
  alt,
  pillText,
  pillTone = 'dark',
  accentColor = '#2563EB',
  size = 'md',
}: {
  baseUrl?: string;
  file: string;
  alt: string;
  pillText: string;
  pillTone?: 'dark' | 'blue' | 'success' | 'warn';
  accentColor?: string;
  size?: 'md' | 'lg';
}) {
  const src = joinBase(baseUrl, `/images/brand/jo-ed/${file}`);
  const pillClass =
    pillTone === 'blue'
      ? 'm5-avatar-pill m5-avatar-pill--blue'
      : pillTone === 'success'
      ? 'm5-avatar-pill m5-avatar-pill--success'
      : pillTone === 'warn'
      ? 'm5-avatar-pill m5-avatar-pill--warn'
      : 'm5-avatar-pill';

  return (
    <div className={size === 'lg' ? 'm5-avatar-stage m5-avatar-stage--lg' : 'm5-avatar-stage'}>
      <div
        className="m5-avatar-plate"
        style={{
          background: `linear-gradient(135deg, ${accentColor}26, ${accentColor}0e)`,
          border: `1px solid ${accentColor}38`,
        }}
        aria-hidden="true"
      />
      <img className="m5-avatar-img" src={src} alt={alt} loading="eager" />
      <span className={pillClass}>{pillText}</span>
    </div>
  );
}

/* ============================================================================
   SLIDE 01 — COVER PARALLAX
   ============================================================================ */
function CoverParallax({ baseUrl }: { baseUrl?: string }) {
  const src = joinBase(baseUrl, '/images/brand/jo-ed/joed-wave-coffee-alpha.png');
  return (
    <div className="m5-cover-stage">
      <div className="m5-cover-plate" aria-hidden="true" />
      <div className="m5-cover-float m5-cover-float--tl">
        <Sparkles size={14} color="#2563EB" />
        <span>English 101 Pace · 5 Career Wins</span>
      </div>
      <img
        className="m5-cover-avatar"
        src={src}
        alt="Jo-Ed waving with a warm coffee cup, welcoming beginners"
        loading="eager"
      />
      <div className="m5-cover-float m5-cover-float--br">
        <CheckCircle2 size={14} color="#16A34A" />
        <span>Zero Tech Background Needed</span>
      </div>
    </div>
  );
}

/* ============================================================================
   SLIDE 02 — WHY BEGINNERS FREEZE (3 MYTHS + 80/20 RULE)
   ============================================================================ */
const MYTHS = [
  {
    id: 'no-skills',
    myth: '"I have no skills to offer."',
    truth: 'You already answer messages, organize tasks, and help people every day. AI helps you put those real wins into clear words.',
  },
  {
    id: 'not-techie',
    myth: '"I am not a tech person."',
    truth: 'If you can send a Messenger or Telegram chat, you can use AI. No coding, no setup, and free tools work great.',
  },
  {
    id: 'sound-fake',
    myth: '"AI will make me sound fake."',
    truth: 'Only when you copy-paste blindly. With the 80/20 rule, AI builds the rough draft and your real story makes it human.',
  },
];

function Myths8020Lab({ baseUrl }: { baseUrl?: string }) {
  const [busted, setBusted] = useState<string[]>(['no-skills']);

  const toggle = (id: string) => {
    setBusted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="m5-lab-grid">
      <div className="m5-main-col">
        <div className="m5-grid-3">
          {MYTHS.map((m) => {
            const isOpen = busted.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => toggle(m.id)}
                className={`m5-glass-card m5-click-card ${isOpen ? 'm5-click-card--done' : ''}`}
              >
                <div className="m5-card-kicker">{isOpen ? 'Myth Busted' : 'Click to Bust Myth'}</div>
                <div className="m5-card-title">{m.myth}</div>
                <p className="m5-card-desc">
                  {isOpen ? m.truth : 'Tap this card to see why this fear holds beginners back.'}
                </p>
              </button>
            );
          })}
        </div>

        <div className="m5-glass-card m5-glass-card--accent">
          <div className="m5-card-kicker">The 80/20 Beginner Rule</div>
          <div className="m5-card-title">AI gives you speed (80%). Your real story gives you trust (20%).</div>
          <div className="m5-bar-track" style={{ margin: '0.45rem 0' }}>
            <div className="m5-bar-ai">80% AI First Draft (Fast Start)</div>
            <div className="m5-bar-human">20% Human Check</div>
          </div>
          <p className="m5-card-desc">
            You never start from a blank white screen — and you never hit send without checking every fact and reading it out loud.
          </p>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-switch-off-alpha.png"
        alt="Jo-Ed flipping the switch on beginner self-doubt"
        pillText={`${busted.length}/3 Myths Busted`}
        pillTone={busted.length === 3 ? 'success' : 'blue'}
        accentColor="#2563EB"
      />
    </div>
  );
}

/* ============================================================================
   SLIDE 03 — YOUR ONE SIMPLE TOOL: THE CRIT METHOD
   ============================================================================ */
const CRIT_PARTS = [
  {
    letter: 'C',
    word: 'Context',
    oneLine: 'Share your real background and the job you want.',
    example: '"I am a fresh grad applying for an Admin Assistant role."',
  },
  {
    letter: 'R',
    word: 'Role',
    oneLine: 'Tell AI who to act as so it uses the right tone.',
    example: '"Act as a patient, practical career coach who uses simple English."',
  },
  {
    letter: 'I',
    word: 'Interview',
    oneLine: 'Secret weapon: tell AI to ask YOU 3 easy questions first.',
    example: '"Ask me 3 short questions about my experience before you write. Wait for my answers."',
    secret: true,
  },
  {
    letter: 'T',
    word: 'Task',
    oneLine: 'Ask for one clear, bite-sized result.',
    example: '"Write a clean 90-word bio and 5 honest CV bullets."',
  },
];

function CritMethodLab({ baseUrl }: { baseUrl?: string }) {
  const [active, setActive] = useState(2); // Default highlight on I (Interview)
  const current = CRIT_PARTS[active];

  return (
    <div className="m5-lab-grid">
      <div className="m5-main-col">
        <div className="m5-grid-4">
          {CRIT_PARTS.map((item, idx) => (
            <button
              key={item.letter}
              type="button"
              onClick={() => setActive(idx)}
              className={`m5-glass-card m5-click-card ${active === idx ? 'm5-glass-card--accent' : ''}`}
            >
              <div className={`m5-letter-badge ${active === idx ? 'm5-letter-badge--active' : ''}`}>
                {item.letter}
              </div>
              <div className="m5-card-title">{item.word}</div>
              <p className="m5-card-desc">{item.oneLine}</p>
            </button>
          ))}
        </div>

        <div className="m5-glass-card m5-glass-card--success">
          <div className="m5-card-kicker">
            {current.secret ? 'Why Interview Is the Secret Weapon' : `Example for ${current.word}`}
          </div>
          <div className="m5-card-title">{current.example}</div>
          <p className="m5-card-desc">
            {current.secret
              ? 'Most beginners freeze because they do not know what details to type. When AI interviews you first, you just answer 3 easy questions in plain everyday words.'
              : 'Combine all four lines in one message and AI stops giving generic robotic answers.'}
          </p>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-crit-alpha.png"
        alt="Jo-Ed pointing to the 4-part CRIT recipe"
        pillText="C · R · I · T = Easy Start"
        pillTone="blue"
        accentColor="#2563EB"
      />
    </div>
  );
}

/* ============================================================================
   SLIDE 04 — STEP 1: DISCOVER WHAT SKILLS YOU ALREADY HAVE
   ============================================================================ */
const BACKGROUNDS = [
  {
    id: 'cs',
    label: 'Customer Service',
    skills: ['Fast chat & phone replies', 'Calm problem solving', 'Order & booking tracking', 'Handling upset buyers'],
    roles: 'Support Rep, Virtual Assistant, Front Desk, Community Manager',
    prompt: `Context: I worked in customer service (phone, chat, or counter) and feel unsure what skills I can offer next.
Role: Act as a patient, practical career coach who speaks in plain, simple English.
Interview: Before listing anything, ask me 4 easy questions about daily problems I solved and tools I used. Wait for my answers.
Task: Turn my answers into: (1) my top 5 job-ready skills in plain English, (2) 3 roles or freelance services I fit right now, and (3) one simple sentence explaining how I help a team.`,
  },
  {
    id: 'admin',
    label: 'Admin / Office',
    skills: ['Spreadsheet tracking', 'Scheduling & follow-ups', 'Clean file organization', 'Writing clear emails'],
    roles: 'Admin Assistant, Operations Coordinator, Executive VA, Data Entry',
    prompt: `Context: I have done basic admin or office work and want to know which marketable skills I can offer.
Role: Act as a patient, practical career coach who speaks in plain, simple English.
Interview: Ask me 4 easy questions about the files, schedules, or reports I helped manage. Wait for my answers.
Task: List my top 5 real skills, 3 roles or freelance services I can apply for this week, and one clear line explaining how I save a boss time.`,
  },
  {
    id: 'retail',
    label: 'Retail / Shop',
    skills: ['Greeting & guiding buyers', 'Cash & stock accuracy', 'Upselling politely', 'Staying calm when busy'],
    roles: 'Sales Coordinator, Store Supervisor, Chat Sales / Inbox Closer, Client Support',
    prompt: `Context: My experience is in retail or helping run a local shop, and I want to turn it into a clear career profile.
Role: Act as a patient, practical career coach who speaks in plain, simple English.
Interview: Ask me 4 easy questions about helping customers, tracking stock, and busy days I handled. Wait for my answers.
Task: Translate my shop work into 5 clear workplace skills, 3 roles I qualify for now, and one plain sentence about the value I bring.`,
  },
  {
    id: 'grad',
    label: 'Fresh Grad',
    skills: ['Research & summarizing', 'Canva / slide design', 'Team event coordination', 'Fast learner with AI tools'],
    roles: 'Junior Marketing Assistant, Content Coordinator, Admin Trainee, Research VA',
    prompt: `Context: I am a fresh graduate with no formal full-time office job yet, only school projects and org help.
Role: Act as a patient, practical career coach who speaks in plain, simple English.
Interview: Ask me 4 easy questions about class projects, group tasks, and software I already know. Wait for my answers.
Task: Pull out 5 honest entry-level skills, 3 starter roles or freelance gigs I can pitch, and one confident intro sentence.`,
  },
  {
    id: 'shifter',
    label: 'Career Shifter',
    skills: ['Reliable time management', 'Clear client communication', 'Training or guiding others', 'Transferable problem solving'],
    roles: 'Junior Growth Marketer, Project Coordinator, Client Success, Freelance VA',
    prompt: `Context: I am shifting careers from [OLD FIELD] into [NEW FIELD] and feel nervous about starting over.
Role: Act as a patient, practical career coach who speaks in plain, simple English.
Interview: Ask me 4 easy questions about what I did well in my old job that still helps in my new target role. Wait for my answers.
Task: Map my top 5 transferable skills, 3 realistic bridge roles, and a 2-sentence story explaining why my past experience is an advantage.`,
  },
];

function SkillFinderLab({ baseUrl }: { baseUrl?: string }) {
  const [selected, setSelected] = useState(0);
  const { copiedKey, copy } = useCopyState();
  const bg = BACKGROUNDS[selected];

  return (
    <div className="m5-lab-grid m5-lab-grid--wide">
      <div className="m5-main-col">
        <div className="m5-tabs">
          {BACKGROUNDS.map((b, i) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelected(i)}
              className={`m5-tab ${selected === i ? 'm5-tab--active' : ''}`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="m5-glass-card">
          <div className="m5-card-kicker">Hidden Skills You Already Have ({bg.label})</div>
          <div className="m5-chip-row" style={{ marginBottom: '0.45rem' }}>
            {bg.skills.map((s) => (
              <span key={s} className="m5-chip">{s}</span>
            ))}
          </div>
          <p className="m5-card-desc">
            <strong>Roles you can target:</strong> {bg.roles}
          </p>
        </div>

        <div className="m5-prompt-box">
          <div className="m5-prompt-head">
            <span className="m5-prompt-label">Step 1 CRIT Prompt — {bg.label}</span>
            <button
              type="button"
              onClick={() => copy(bg.id, bg.prompt)}
              className={`m5-copy-btn ${copiedKey === bg.id ? 'm5-copy-btn--copied' : ''}`}
            >
              {copiedKey === bg.id ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedKey === bg.id ? 'Copied!' : 'Copy CRIT Prompt'}</span>
            </button>
          </div>
          <pre className="m5-prompt-text">{bg.prompt}</pre>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-lesson1-alpha.png"
        alt="Jo-Ed highlighting real marketable skills"
        pillText="You have real skills!"
        pillTone="success"
        accentColor="#16A34A"
      />
    </div>
  );
}

/* ============================================================================
   SLIDE 05 — STEP 2: PROFILE CREATION (LINKEDIN / UPWORK / JOBSTREET)
   ============================================================================ */
const PROFILE_MODES = {
  job: {
    label: 'Job Seeker Profile (LinkedIn / JobStreet)',
    weak: '"Hardworking and passionate self-starter looking for any opportunity to grow and leverage my dynamic skills."',
    strong: '"Admin & Customer Support Specialist who keeps busy inboxes and Google Sheets tidy. Helped a local team reply to 30+ daily buyer messages faster so repeat orders stayed on track."',
    prompt: `Context: I am building my LinkedIn and JobStreet profile to apply for [TARGET JOB TITLE] roles.
Role: Act as a recruiter who prefers plain, honest profiles over buzzwords.
Interview: Ask me 3 quick questions about who I want to help, one real task I am proud of, and the tools I use. Wait for my answers.
Task: Write (1) 3 clear headlines under 12 words, (2) a warm 80-word About bio in simple English, and (3) a 6-item skills list. No clichés like "passionate self-starter".`,
  },
  freelance: {
    label: 'Freelancer Profile (Upwork / Social)',
    weak: '"I can do everything: data entry, social media, design, admin, virtual assistant. Please hire me, I work very hard."',
    strong: '"Virtual Assistant for small shops and clinics. I organize daily bookings in Google Sheets, answer Facebook/Telegram inquiries politely, and create clean Canva promo posts on schedule."',
    prompt: `Context: I am creating my first Upwork profile to offer [1-2 SIMPLE SERVICES: ADMIN SUPPORT / SOCIAL POSTS / INBOX REPLIES] to small business owners.
Role: Act as a client hiring a reliable beginner freelancer.
Interview: Ask me 3 quick questions about the exact tasks I can handle today, my hours, and one sample I can show. Wait for my answers.
Task: Write (1) a clear service title, (2) an 80-word profile bio focused on how I save clients time, and (3) 3 starter service bullets in plain English.`,
  },
};

function ProfileBuilderLab({ baseUrl }: { baseUrl?: string }) {
  const [mode, setMode] = useState<'job' | 'freelance'>('job');
  const { copiedKey, copy } = useCopyState();
  const data = PROFILE_MODES[mode];

  return (
    <div className="m5-lab-grid m5-lab-grid--wide">
      <div className="m5-main-col">
        <div className="m5-tabs">
          <button
            type="button"
            onClick={() => setMode('job')}
            className={`m5-tab ${mode === 'job' ? 'm5-tab--active' : ''}`}
          >
            Job Seeker Profile
          </button>
          <button
            type="button"
            onClick={() => setMode('freelance')}
            className={`m5-tab ${mode === 'freelance' ? 'm5-tab--active' : ''}`}
          >
            Freelancer Profile
          </button>
        </div>

        <div className="m5-grid-2">
          <div className="m5-glass-card m5-glass-card--danger">
            <div className="m5-card-kicker" style={{ color: '#B91C1C' }}>Weak Bio (Too Vague)</div>
            <p className="m5-card-desc">{data.weak}</p>
          </div>
          <div className="m5-glass-card m5-glass-card--success">
            <div className="m5-card-kicker" style={{ color: '#15803D' }}>Strong Human Bio (Clear Value)</div>
            <p className="m5-card-desc">{data.strong}</p>
          </div>
        </div>

        <div className="m5-prompt-box">
          <div className="m5-prompt-head">
            <span className="m5-prompt-label">Step 2 CRIT Prompt — {data.label}</span>
            <button
              type="button"
              onClick={() => copy(mode, data.prompt)}
              className={`m5-copy-btn ${copiedKey === mode ? 'm5-copy-btn--copied' : ''}`}
            >
              {copiedKey === mode ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedKey === mode ? 'Copied!' : 'Copy CRIT Prompt'}</span>
            </button>
          </div>
          <pre className="m5-prompt-text">{data.prompt}</pre>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-camera-alpha.png"
        alt="Jo-Ed showing how to frame a clear human profile"
        pillText="Clear beats clever"
        pillTone="blue"
        accentColor="#2563EB"
      />
    </div>
  );
}

/* ============================================================================
   SLIDE 06 — STEP 3: RESUME / CV BUILDER
   ============================================================================ */
const CV_EXAMPLES = [
  {
    id: 'inbox',
    label: 'Customer Replies',
    bad: '"Responsible for answering customer messages on Facebook."',
    good: '"Replied to 30+ daily Facebook and phone inquiries, helping repeat buyers book faster with fewer missed orders."',
  },
  {
    id: 'sheets',
    label: 'Admin / Tracking',
    bad: '"Helped with office paperwork and Excel sheets."',
    good: '"Tracked daily sales and supplier invoices in Google Sheets so the owner saw weekly totals in 2 minutes."',
  },
  {
    id: 'school',
    label: 'School / Volunteer',
    bad: '"Member of student club and helped with events."',
    good: '"Coordinated sign-ups and social promo posts in Canva for a 60-person campus workshop that ran on schedule."',
  },
];

const CV_PROMPT = `Context: I am applying for a [TARGET JOB TITLE] role. Here are my messy notes of past work, school projects, or volunteer help: [PASTE ROUGH NOTES].
Role: Act as a friendly hiring manager who writes clean, ATS-friendly 1-page CVs in plain English.
Interview: Ask me 3 short questions to pull out real numbers, tools I used, or problems I solved. Wait for my answers.
Task: Draft a clean 1-page CV with: (1) a 2-sentence Summary, (2) 3-4 clear action bullets per role using simple verbs (Helped, Tracked, Built, Replied), and (3) a Skills list. Never invent fake jobs or numbers.`;

function CvBuilderLab({ baseUrl }: { baseUrl?: string }) {
  const [idx, setIdx] = useState(0);
  const { copiedKey, copy } = useCopyState();
  const ex = CV_EXAMPLES[idx];

  return (
    <div className="m5-lab-grid m5-lab-grid--wide">
      <div className="m5-main-col">
        <div className="m5-tabs">
          {CV_EXAMPLES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`m5-tab ${idx === i ? 'm5-tab--active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="m5-grid-2">
          <div className="m5-glass-card m5-glass-card--danger">
            <div className="m5-card-kicker" style={{ color: '#B91C1C' }}>Bad Bullet (Vague Duty)</div>
            <p className="m5-card-desc">{ex.bad}</p>
          </div>
          <div className="m5-glass-card m5-glass-card--success">
            <div className="m5-card-kicker" style={{ color: '#15803D' }}>Strong Result Bullet (Honest &amp; Clear)</div>
            <p className="m5-card-desc">{ex.good}</p>
          </div>
        </div>

        <div className="m5-prompt-box">
          <div className="m5-prompt-head">
            <span className="m5-prompt-label">Step 3 CRIT Prompt — Clean 1-Page CV Builder</span>
            <button
              type="button"
              onClick={() => copy('cv', CV_PROMPT)}
              className={`m5-copy-btn ${copiedKey === 'cv' ? 'm5-copy-btn--copied' : ''}`}
            >
              {copiedKey === 'cv' ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedKey === 'cv' ? 'Copied!' : 'Copy CRIT Prompt'}</span>
            </button>
          </div>
          <pre className="m5-prompt-text">{CV_PROMPT}</pre>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-audit-alpha.png"
        alt="Jo-Ed auditing a resume for clear honest results"
        pillText="1 Page · Zero Fluff"
        pillTone="blue"
        accentColor="#2563EB"
      />
    </div>
  );
}

/* ============================================================================
   SLIDE 07 — STEP 4: COVER LETTER THAT SOUNDS LIKE YOU (COPY BAD vs COPY CRIT)
   ============================================================================ */
const BAD_CL_PROMPT = 'Write a cover letter for an Admin Assistant job.';
const CRIT_CL_PROMPT = `Context: I am applying for [JOB TITLE] at [COMPANY NAME]. Here are 3 lines from their job post: [PASTE JOB POST].
Role: Act as a warm, straightforward hiring manager who hates robotic AI cover letters.
Interview: Ask me 3 quick questions: (1) why I like this role, (2) one real task I have done that fits, and (3) when I can start. Wait for my answers.
Task: Write a short, polite cover letter (120-150 words) in everyday English. Ban words like "delve", "leverage", "passionate self-starter", and "esteemed company".`;

function CoverLetterLab({ baseUrl }: { baseUrl?: string }) {
  const { copiedKey, copy } = useCopyState();

  return (
    <div className="m5-lab-grid m5-lab-grid--wide">
      <div className="m5-main-col">
        <div className="m5-grid-2">
          <div className="m5-glass-card m5-glass-card--danger">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
              <span className="m5-card-kicker" style={{ color: '#B91C1C', margin: 0 }}>Robotic AI Letter</span>
              <button
                type="button"
                onClick={() => copy('bad', BAD_CL_PROMPT)}
                className={`m5-copy-btn ${copiedKey === 'bad' ? 'm5-copy-btn--copied' : 'm5-copy-btn--bad'}`}
              >
                {copiedKey === 'bad' ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedKey === 'bad' ? 'Copied!' : 'Copy Bad'}</span>
              </button>
            </div>
            <p className="m5-card-desc">
              "Dear Sir/Madam, I am writing to express my enthusiastic interest... As a passionate, detail-oriented self-starter, I am eager to leverage my dynamic skill set..."
            </p>
          </div>

          <div className="m5-glass-card m5-glass-card--success">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
              <span className="m5-card-kicker" style={{ color: '#15803D', margin: 0 }}>Short Human Letter</span>
              <button
                type="button"
                onClick={() => copy('crit', CRIT_CL_PROMPT)}
                className={`m5-copy-btn ${copiedKey === 'crit' ? 'm5-copy-btn--copied' : ''}`}
              >
                {copiedKey === 'crit' ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedKey === 'crit' ? 'Copied!' : 'Copy CRIT'}</span>
              </button>
            </div>
            <p className="m5-card-desc">
              "Hi [Name], I saw your post for Admin Assistant at [Company]. I spent two years tracking daily orders and replying to buyers in Google Sheets and Messenger. I'd love to share how I can help on a quick call."
            </p>
          </div>
        </div>

        <div className="m5-prompt-box">
          <div className="m5-prompt-head">
            <span className="m5-prompt-label">Live Demo CRIT Prompt (Paste Right After Copy Bad)</span>
            <button
              type="button"
              onClick={() => copy('crit-full', CRIT_CL_PROMPT)}
              className={`m5-copy-btn ${copiedKey === 'crit-full' ? 'm5-copy-btn--copied' : ''}`}
            >
              {copiedKey === 'crit-full' ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedKey === 'crit-full' ? 'Copied!' : 'Copy CRIT Prompt'}</span>
            </button>
          </div>
          <pre className="m5-prompt-text">{CRIT_CL_PROMPT}</pre>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-chef-bot-alpha.png"
        alt="Jo-Ed comparing robotic AI text with warm human writing"
        pillText="Live Demo Ready"
        pillTone="success"
        accentColor="#16A34A"
      />
    </div>
  );
}

/* ============================================================================
   SLIDE 08 — STEP 5: INTERVIEW PREP (3-MODE MOCK INTERVIEWER)
   ============================================================================ */
const INTERVIEW_MODES = [
  {
    id: 'intro',
    label: 'Tell Me About Yourself',
    tip: 'Build a natural 60-second intro using Present -> Past -> Future so you start every call calm.',
    prompt: `Context: I have an interview for [JOB TITLE] at [COMPANY]. My background is [1-2 SENTENCES ABOUT PAST WORK OR SCHOOL].
Role: Act as a supportive interview coach for beginners.
Interview: Ask me 3 simple questions about what I do well, why I want this job, and what I want to learn next. Wait for my answers.
Task: Write a natural 60-second "Tell me about yourself" answer using Present -> Past -> Future. Keep sentences short and easy to say out loud.`,
  },
  {
    id: 'tough',
    label: 'Tough Question Practice',
    tip: 'Prepare honest, calm answers for "Why no experience?", "Biggest weakness?", or "Salary expectation?"',
    prompt: `Context: I am interviewing for [JOB TITLE]. I am most nervous about [E.G., HAVING LITTLE EXPERIENCE / EXPLAINING A GAP / SALARY].
Role: Act as a realistic but kind hiring manager.
Interview: Ask me 2 quick questions about my real strengths and my biggest worry. Wait for my answers.
Task: Give me the top 5 tough questions I might hear, plus short honest bullet talking points for each (not robotic scripts) and 2 smart questions I can ask them.`,
  },
  {
    id: 'mock',
    label: 'Live Mock Interview Simulator',
    tip: 'AI asks ONE question at a time, waits for your reply, scores your clarity 1-10, and coaches you.',
    prompt: `Context: I want to practice a live mock interview for [JOB TITLE].
Role: Act as the hiring manager for [COMPANY / BUSINESS TYPE].
Interview: Ask me ONE interview question at a time and wait for my reply. Do not list all questions at once.
Task: After each answer I give, score my clarity from 1 to 10, tell me 1 thing I did well, and show 1 simpler way to make it stronger. Run 5 questions total.`,
  },
];

function InterviewPrepLab({ baseUrl }: { baseUrl?: string }) {
  const [modeIdx, setModeIdx] = useState(0);
  const { copiedKey, copy } = useCopyState();
  const mode = INTERVIEW_MODES[modeIdx];

  return (
    <div className="m5-lab-grid m5-lab-grid--wide">
      <div className="m5-main-col">
        <div className="m5-tabs">
          {INTERVIEW_MODES.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeIdx(i)}
              className={`m5-tab ${modeIdx === i ? 'm5-tab--active' : ''}`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="m5-glass-card m5-glass-card--accent">
          <div className="m5-card-kicker">Practice Without Judgment</div>
          <div className="m5-card-title">{mode.label}</div>
          <p className="m5-card-desc">{mode.tip}</p>
        </div>

        <div className="m5-prompt-box">
          <div className="m5-prompt-head">
            <span className="m5-prompt-label">Step 5 CRIT Prompt — {mode.label}</span>
            <button
              type="button"
              onClick={() => copy(mode.id, mode.prompt)}
              className={`m5-copy-btn ${copiedKey === mode.id ? 'm5-copy-btn--copied' : ''}`}
            >
              {copiedKey === mode.id ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedKey === mode.id ? 'Copied!' : 'Copy CRIT Prompt'}</span>
            </button>
          </div>
          <pre className="m5-prompt-text">{mode.prompt}</pre>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-qa-listen-alpha.png"
        alt="Jo-Ed listening attentively like a friendly mock interviewer"
        pillText="Practice Out Loud 3x"
        pillTone="blue"
        accentColor="#2563EB"
      />
    </div>
  );
}

/* ============================================================================
   SLIDE 09 — LIVE 5-MINUTE CHALLENGE (PICK ANY OF THE 5 STEPS)
   ============================================================================ */
const CHALLENGE_STEPS = [
  {
    id: 's1',
    short: '1. Find Skills',
    title: 'Step 1: Uncover Your Top 5 Skills',
    prompt: BACKGROUNDS[0].prompt,
  },
  {
    id: 's2',
    short: '2. Build Profile',
    title: 'Step 2: Write Your Clear Bio',
    prompt: PROFILE_MODES.job.prompt,
  },
  {
    id: 's3',
    short: '3. Draft CV',
    title: 'Step 3: Clean 1-Page CV Draft',
    prompt: CV_PROMPT,
  },
  {
    id: 's4',
    short: '4. Cover Letter',
    title: 'Step 4: Short Human Cover Letter',
    prompt: CRIT_CL_PROMPT,
  },
  {
    id: 's5',
    short: '5. Mock Interview',
    title: 'Step 5: 5-Question Mock Interview',
    prompt: INTERVIEW_MODES[2].prompt,
  },
];

function LiveChallengeLab({ baseUrl }: { baseUrl?: string }) {
  const [stepIdx, setStepIdx] = useState(0);
  const { copiedKey, copy } = useCopyState();
  const current = CHALLENGE_STEPS[stepIdx];

  return (
    <div className="m5-lab-grid m5-lab-grid--wide">
      <div className="m5-main-col">
        <div className="m5-tabs">
          {CHALLENGE_STEPS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setStepIdx(i)}
              className={`m5-tab ${stepIdx === i ? 'm5-tab--active' : ''}`}
            >
              {s.short}
            </button>
          ))}
        </div>

        <div className="m5-grid-3">
          <div className="m5-glass-card">
            <div className="m5-card-kicker">Minute 01</div>
            <div className="m5-card-title">Copy &amp; Paste</div>
            <p className="m5-card-desc">Click Copy below and paste into free Gemini or ChatGPT.</p>
          </div>
          <div className="m5-glass-card">
            <div className="m5-card-kicker">Minutes 02–03</div>
            <div className="m5-card-title">Answer AI Live</div>
            <p className="m5-card-desc">Reply to AI's 3 easy questions in plain everyday words.</p>
          </div>
          <div className="m5-glass-card m5-glass-card--success">
            <div className="m5-card-kicker" style={{ color: '#15803D' }}>Minutes 04–05</div>
            <div className="m5-card-title">Human Polish</div>
            <p className="m5-card-desc">Read the draft out loud and tweak 1 line so it sounds like you.</p>
          </div>
        </div>

        <div className="m5-prompt-box">
          <div className="m5-prompt-head">
            <span className="m5-prompt-label">Live Screen-Share — {current.title}</span>
            <button
              type="button"
              onClick={() => copy(current.id, current.prompt)}
              className={`m5-copy-btn ${copiedKey === current.id ? 'm5-copy-btn--copied' : ''}`}
            >
              {copiedKey === current.id ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedKey === current.id ? 'Copied!' : 'Copy CRIT Prompt'}</span>
            </button>
          </div>
          <pre className="m5-prompt-text">{current.prompt}</pre>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-sprint-alpha.png"
        alt="Jo-Ed sprinting through the 5-minute live AI challenge"
        pillText="5 Minutes = 1 Real Win"
        pillTone="warn"
        accentColor="#D97706"
      />
    </div>
  );
}

/* ============================================================================
   SLIDE 10 — THE 60-SECOND HUMAN CHECK & SAFETY RULES
   ============================================================================ */
const SAFETY_CHECKS = [
  {
    id: 'truth',
    num: '01',
    title: 'Truth Check',
    desc: 'Never invent fake jobs, degrees, tools, or numbers. Delete anything AI guessed for you.',
  },
  {
    id: 'privacy',
    num: '02',
    title: 'Privacy Check',
    desc: 'Never paste national ID numbers, passport info, bank accounts, or passwords into AI.',
  },
  {
    id: 'voice',
    num: '03',
    title: 'Voice Check',
    desc: 'Read every CV bullet and cover letter out loud. Cut stiff words you would never say.',
  },
  {
    id: 'specifics',
    num: '04',
    title: 'Specifics Check',
    desc: 'Swap generic phrases for one real example, and confirm the right company name.',
  },
];

function HumanSafetyLab({ baseUrl }: { baseUrl?: string }) {
  const [checked, setChecked] = useState<string[]>(['truth']);

  const toggle = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allDone = checked.length === SAFETY_CHECKS.length;

  return (
    <div className="m5-lab-grid">
      <div className="m5-main-col">
        <div className="m5-grid-2">
          {SAFETY_CHECKS.map((c) => {
            const done = checked.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => toggle(c.id)}
                className={`m5-glass-card m5-click-card ${done ? 'm5-click-card--done' : ''}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="m5-card-kicker">Check {c.num}</span>
                  <ShieldCheck size={16} color={done ? '#16A34A' : '#94A3B8'} />
                </div>
                <div className="m5-card-title">{c.title}</div>
                <p className="m5-card-desc">{c.desc}</p>
              </button>
            );
          })}
        </div>

        <div className={`m5-glass-card ${allDone ? 'm5-glass-card--success' : 'm5-glass-card--accent'}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <UserCheck size={18} color={allDone ? '#15803D' : '#1D4ED8'} />
            <span className="m5-card-title" style={{ margin: 0 }}>
              {allDone
                ? 'All 4 Human Checks Passed — Safe and Ready to Send!'
                : `Click all 4 checks above (${checked.length}/4 done) to unlock safe sending.`}
            </span>
          </div>
        </div>
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-never-paste-alpha.png"
        alt="Jo-Ed reminding beginners to protect private info and stay honest"
        pillText={allDone ? 'Safe to Send!' : 'Protect Your Trust'}
        pillTone={allDone ? 'success' : 'warn'}
        accentColor={allDone ? '#16A34A' : '#DC2626'}
      />
    </div>
  );
}

/* ============================================================================
   SLIDE 11 — 7-DAY STARTER PLAN & OPEN Q&A
   ============================================================================ */
const SEVEN_DAY_PLAN = [
  { day: 'Day 01', task: 'Run Step 1 (Skill Finder) and write down your top 5 real skills.' },
  { day: 'Day 02', task: 'Update your LinkedIn, Upwork, or JobStreet headline and bio.' },
  { day: 'Day 03', task: 'Draft and save your clean 1-page CV as FirstName-LastName-CV.pdf.' },
  { day: 'Day 04', task: 'Pick 1 real job post and write a short human cover letter.' },
  { day: 'Day 05', task: 'Practice your 60-second intro + 5-question Mock Interview out loud.' },
  { day: 'Day 06–07', task: 'Run the 60-Second Human Check and send 3 real applications.' },
];

const QA_ITEMS = [
  {
    q: 'What if I still feel nervous about applying?',
    a: 'You do not need to feel 100% ready. Send 3 honest applications as practice — confidence comes AFTER you start, not before.',
  },
  {
    q: 'Will employers get mad if I used AI to polish my CV?',
    a: 'Not when every fact is true and you read it in your own voice. Employers hate fake claims and robotic fluff, not clean writing.',
  },
  {
    q: 'What is the next step after I land confidence with AI 101?',
    a: 'Join our Growth Marketing session next — you will use the same CRIT method to create content, funnels, and client offers.',
  },
];

function SevenDayQaLab({ baseUrl }: { baseUrl?: string }) {
  const [tab, setTab] = useState<'plan' | 'qa'>('plan');
  const [doneDays, setDoneDays] = useState<string[]>(['Day 01']);

  const toggleDay = (day: string) => {
    setDoneDays((prev) => (prev.includes(day) ? prev.filter((x) => x !== day) : [...prev, day]));
  };

  return (
    <div className="m5-lab-grid">
      <div className="m5-main-col">
        <div className="m5-tabs">
          <button
            type="button"
            onClick={() => setTab('plan')}
            className={`m5-tab ${tab === 'plan' ? 'm5-tab--active' : ''}`}
          >
            <CheckCircle2 size={14} />
            <span>7-Day Starter Plan</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('qa')}
            className={`m5-tab ${tab === 'qa' ? 'm5-tab--active' : ''}`}
          >
            <HelpCircle size={14} />
            <span>Open Q&amp;A (Ask Anything)</span>
          </button>
        </div>

        {tab === 'plan' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.38rem' }}>
            {SEVEN_DAY_PLAN.map((item) => {
              const done = doneDays.includes(item.day);
              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => toggleDay(item.day)}
                  className={`m5-day-row ${done ? 'm5-day-row--done' : ''}`}
                >
                  <span className="m5-day-tag">{item.day}</span>
                  <span style={{ flex: 1 }}>{item.task}</span>
                  {done && <Check size={15} color="#16A34A" />}
                </button>
              );
            })}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {QA_ITEMS.map((item) => (
              <div key={item.q} className="m5-glass-card">
                <div className="m5-card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MessageSquare size={14} color="#2563EB" />
                  <span>{item.q}</span>
                </div>
                <p className="m5-card-desc">{item.a}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <AvatarCutout
        baseUrl={baseUrl}
        file="joed-coffee-alpha.png"
        alt="Jo-Ed smiling with coffee, ready for beginner questions"
        pillText="15 Mins a Day Wins"
        pillTone="success"
        accentColor="#16A34A"
      />
    </div>
  );
}

/* ============================================================================
   SLIDE 12 — TAKE-HOME AI 101 CAREER STARTER PACK (PDF + 5 QUICK-COPY CARDS)
   ============================================================================ */
function StarterFinaleLab({ baseUrl, labConfig }: { baseUrl?: string; labConfig?: Record<string, any> }) {
  const { copiedKey, copy } = useCopyState();
  const examPortalUrl = labConfig?.examPortalUrl || '../module/module-05/';
  const printUrl = labConfig?.printUrl || '../module/module-05/print/';
  const pdfDownloadUrl = joinBase(baseUrl, '/downloads/CBS-AI-101-Career-Starter-Pack.pdf');

  return (
    <div className="m5-finale-grid">
      <div className="m5-main-col">
        <div>
          <span className="m5-finale-pill">12 — Take-Home Career Starter Pack</span>
          <h1 className="m5-finale-title">Download your 6-page AI 101 Pack &amp; start Day 1 tonight</h1>
          <p className="m5-finale-lead">
            Grab the full printable PDF with all 5 CRIT prompts, before/after examples, and your 7-day tracker — or quick-copy any step below.
          </p>
        </div>

        <div className="m5-quick-grid">
          {CHALLENGE_STEPS.map((step) => (
            <div key={step.id} className="m5-glass-card m5-quick-card">
              <div className="m5-card-title" style={{ fontSize: '0.8rem', margin: 0 }}>{step.short}</div>
              <button
                type="button"
                onClick={() => copy(step.id, step.prompt)}
                className={`m5-copy-btn ${copiedKey === step.id ? 'm5-copy-btn--copied' : ''}`}
                style={{ alignSelf: 'flex-start' }}
              >
                {copiedKey === step.id ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedKey === step.id ? 'Copied!' : 'Copy CRIT'}</span>
              </button>
            </div>
          ))}
        </div>

        <div className="row-wrap" style={{ paddingTop: '0.15rem' }}>
          <a
            href={pdfDownloadUrl}
            download="CBS-AI-101-Career-Starter-Pack.pdf"
            className="btn btn-primary"
          >
            <Download size={16} />
            <span>Download AI 101 Career Starter Pack (PDF)</span>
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
        alt="Jo-Ed celebrating your first step from zero to job-ready"
        pillText="You're Ready to Start!"
        pillTone="success"
        accentColor="#16A34A"
        size="lg"
      />
    </div>
  );
}

export default function Module05DeckIsland({ kind, baseUrl, labConfig }: IslandProps) {
  switch (kind) {
    case 'm5-cover-parallax':
      return <CoverParallax baseUrl={baseUrl} />;
    case 'm5-myths-8020':
      return <Myths8020Lab baseUrl={baseUrl} />;
    case 'm5-crit-method':
      return <CritMethodLab baseUrl={baseUrl} />;
    case 'm5-skill-finder':
      return <SkillFinderLab baseUrl={baseUrl} />;
    case 'm5-profile-builder':
      return <ProfileBuilderLab baseUrl={baseUrl} />;
    case 'm5-cv-builder':
      return <CvBuilderLab baseUrl={baseUrl} />;
    case 'm5-cover-letter':
      return <CoverLetterLab baseUrl={baseUrl} />;
    case 'm5-interview-prep':
      return <InterviewPrepLab baseUrl={baseUrl} />;
    case 'm5-live-challenge':
      return <LiveChallengeLab baseUrl={baseUrl} />;
    case 'm5-human-safety':
      return <HumanSafetyLab baseUrl={baseUrl} />;
    case 'm5-seven-day-qa':
      return <SevenDayQaLab baseUrl={baseUrl} />;
    case 'm5-starter-finale':
      return <StarterFinaleLab baseUrl={baseUrl} labConfig={labConfig} />;
    default:
      return null;
  }
}
