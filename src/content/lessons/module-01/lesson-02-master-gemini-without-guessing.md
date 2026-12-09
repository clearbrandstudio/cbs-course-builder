---
moduleSlug: module-01
lessonSlug: lesson-02-master-gemini-without-guessing
order: 2
title: Master Gemini Without Guessing
durationMinutes: 12
learningGoal: Switch Gemini models cleanly in Chrome, protect client privacy on Day 1, and stop AI
  from inventing fake facts.
heroImage: /images/module-01/lesson-02.png
heroAlt: Jo-Ed riding a blue sport motorbike shifting gears uphill
slides:
  - id: s07-chrome-gemini
    kind: chrome-gemini
    kicker: Chrome step-by-step guide
    headline: How to switch models inside Gemini
    lead: Open gemini.google.com in Chrome and pick the right Gemini 4 model before you type.
    labConfig:
      url: https://gemini.google.com
      activePill: Gemini 4 Hydrogen
      models:
        - name: Gemini 4 Hydrogen
          badge: Fast
          tone: neutral
          desc: Quick daily help, short captions, spellcheck, and fast rewrites.
        - name: Gemini 4 Carbon
          badge: Balanced
          tone: success
          desc: Everyday 7-day Facebook calendars, neighborly posts, and friendly client replies.
        - name: Gemini 4 Neon (High)
          badge: Heavy Thinking
          tone: accent
          desc: Messy client briefs, full product pages, strategy, and catching hidden mistakes.
      steps:
        - title: 1. Open Chrome
          detail: Go to gemini.google.com with your work Google account.
        - title: 2. Click the Model Pill
          detail: Tap the model selector (for example, Gemini 4 Hydrogen) before typing.
        - title: 3. Match the Job
          detail: Use Neon for messy briefs, Carbon for weekly posts, and Hydrogen for quick edits.
  - id: s08-privacy-switch
    kind: compare-cards
    kicker: Keep client secrets safe
    headline: Turn OFF AI training before Day 1
    lead: One leaked password or customer phone list can end your freelancing career.
    labConfig:
      leftImage: /images/brand/jo-ed/joed-switch-off-alpha.png
      leftImageAlt: Jo-Ed happily pulling down a mechanical power lever to switch AI training OFF
      leftTitle: Where to click in Gemini
      leftBadge: Activity OFF
      leftTone: accent
      leftItems:
        - 1. Click Settings (bottom-left gear icon)
        - 2. Open Gemini Apps Activity
        - 3. Click Turn Off so client drafts are not used for public training
      rightImage: /images/brand/jo-ed/joed-never-paste-alpha.png
      rightImageAlt: Jo-Ed making a comedic panicked arms-crossed X gesture signaling never paste private data
      rightTitle: NEVER paste these into ANY AI
      rightBadge: Zero exceptions
      rightTone: danger
      rightItems:
        - Client passwords, OTP codes, or bank logins
        - Customer phone numbers, home addresses, or emails
        - Private contracts or ID photos — replace real names with [Client A]
  - id: s09-moto-gears
    kind: lab-moto
    kicker: One simple rule for picking AI models
    headline: Shift AI gears like a motorbike
    lead: Match your Gemini 4 model to the road — Neon for steep hills, Carbon for city posts, Hydrogen
      for speed.
    labConfig:
      gears:
        - gear: 1
          shortLabel: Gear 1 — Neon
          name: Gear 1 — Steep Hill (Gemini 4 Neon)
          modelTier: Gemini 4 Neon (High)
          terrain: Steep mountain climb — maximum reasoning
          slopeDeg: -8
          speedSec: 3.2s
          torquePct: 96
          speedPct: 28
          useCase: Messy client briefs, full product pages, and auditing drafts for hidden factual mistakes.
          rule: Stay in Gemini 4 Neon whenever accuracy and strategy matter more than speed.
        - gear: 2
          shortLabel: Gear 2 — Carbon
          name: Gear 2 — City Road (Gemini 4 Carbon)
          modelTier: Gemini 4 Carbon (Medium)
          terrain: Smooth city streets — everyday drafting
          slopeDeg: -3
          speedSec: 1.9s
          torquePct: 68
          speedPct: 66
          useCase: Writing 7-day Facebook calendars, neighborly captions, and friendly client replies.
          rule: Use Gemini 4 Carbon for 70% of your daily client writing once the Fact Sheet is attached.
        - gear: 3
          shortLabel: Gear 3 — Hydrogen
          name: Gear 3 — Flat Highway (Gemini 4 Hydrogen)
          modelTier: Gemini 4 Hydrogen (Fast)
          terrain: Flat highway — instant lightweight speed
          slopeDeg: 0
          speedSec: 0.95s
          torquePct: 35
          speedPct: 98
          useCase: Fixing spelling, shortening long sentences, and brainstorming 10 quick hooks.
          rule: Shift to Gemini 4 Hydrogen for quick polish and cleanup — never for messy strategy.
    image:
      src: /images/brand/jo-ed/joed-moto-alpha.png
      alt: Jo-Ed riding a sport motorbike shifting gears uphill
  - id: s10a-fact-sheet
    kind: fact-sheet
    kicker: Single source of truth
    headline: Attach your Client Fact Sheet before typing
    lead: Upload one clean Google Doc or PDF with approved prices and rules so Gemini never guesses.
    labConfig:
      docPreview: /images/brand/jo-ed/factsheet-doc-card.png
      docPreviewAlt: Google Doc preview of the Mila Bakeshop filled Client Fact Sheet with prices, hours,
        and pickup rules
      pdfDownload: /downloads/CBS-Client-Fact-Sheet-Template.pdf
      googleDocUrl: https://docs.google.com/document/d/1RX2Q1L55pfqBMWVLsp_4TUO0lC-hYHg9YLJZMhB7f2U/copy
      steps:
        - title: Make a copy of the Fact Sheet
          detail: Fill in your client's approved prices, hours, ingredients, and pickup rules (just like the
            Mila's Bakeshop sample).
        - title: Click + (Add files) inside Gemini
          detail: Attach your Client_FactSheet.pdf or Google Doc right inside the prompt bar before asking for
            posts.
        - title: Lock Gemini strictly to the file
          detail: 'Always write: "Only use facts from the attached Fact Sheet. Never invent prices or delivery
            offers."'
  - id: s10-crit-brake
    kind: steps
    kicker: The Pause Brake (CRIT)
    headline: "Tell AI: Ask 3 questions first"
    lead: Even with a Fact Sheet attached, tell AI to pause and ask if any detail is missing.
    steps:
      - title: C — Facts (Attach Fact Sheet)
        detail: Attach your client Fact Sheet file with exact menu, prices, hours, and rules.
      - title: R — Role
        detail: "Tell AI who to act as (for example: friendly local bakery writer)."
      - title: I — Ask First (The Brake)
        detail: 'Add this line: "Stop. Ask me 3 questions about anything missing before you write."'
      - title: T — Job (Task)
        detail: Let AI write the final post ONLY after you answer its 3 questions.
    image:
      src: /images/brand/jo-ed/joed-crit-alpha.png
      alt: Jo-Ed holding a clipboard beside a glowing amber pause button
  - id: s11-prompt-compare
    kind: prompt
    kicker: See the difference in 10 seconds
    headline: Vague prompt vs. Fact-locked prompt
    lead: Attach your Fact Sheet first, then copy this starter prompt for every client.
    codeBlock:
      label: Copy-ready Fact-Locked CRIT Prompt
      language: text
      copyable: true
      code: |
        ATTACHED FILE: 01_Milas_Bakeshop_FactSheet.pdf
        RULE: Use ONLY facts inside the attached Fact Sheet. Never invent prices or delivery offers.

        ROLE: Write like a warm, honest neighborhood bakery owner. Use plain Grade-6 English.
        BAN WORDS: delve, tapestry, elevate, seamless, game-changer, fast-paced world.

        PAUSE BRAKE: Before writing, ask me 3 short questions if any detail is missing.
        JOB: After I reply, write 1 short Facebook post under 70 words.
quiz:
  - question: What is the very first setting you should turn OFF in Gemini before pasting client drafts?
    options:
      - Dark Mode in Chrome.
      - Gemini Apps Activity (so client drafts are not used for public AI training).
      - Spellcheck inside Google Docs.
    correctIndex: 1
    explanation: Turning off Gemini Apps Activity protects your client's private business notes from
      being used for public training.
  - question: When should you shift to Gemini 4 Neon (Gear 1) instead of Gemini 4 Hydrogen (Gear 3)?
    options:
      - For sorting messy client briefs, writing product pages, and catching hidden factual mistakes.
      - Only for fixing one spelling typo.
      - Never — always use the smallest model for everything.
    correctIndex: 0
    explanation: Use Gemini 4 Neon for heavy reasoning, Gemini 4 Carbon for everyday posts, and Gemini 4
      Hydrogen for quick edits.
  - question: What should you attach in Gemini BEFORE asking it to write posts for a client?
    options:
      - Nothing — let Gemini guess the prices from the internet.
      - The client's approved Fact Sheet (PDF or Google Doc) + the Pause Brake instruction.
      - Your client's private bank login.
    correctIndex: 1
    explanation: Attaching the approved Fact Sheet locks Gemini to real prices, hours, and rules so it
      never invents fake offers.
takeaways:
  - Turn OFF Gemini Apps Activity and never paste passwords, phone numbers, or private IDs.
  - "Shift Gemini 4 gears cleanly: Neon for steep thinking, Carbon for daily posts, Hydrogen for
    speed."
  - Always attach your Client Fact Sheet and add the Pause Brake ('Ask me 3 questions first').
---
