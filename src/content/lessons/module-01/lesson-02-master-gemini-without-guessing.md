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
    lead: Open gemini.google.com in Chrome and pick the right brain before you type.
    labConfig:
      url: https://gemini.google.com
      activePill: 2.5 Flash
      models:
        - name: Fast (Flash)
          badge: Quick
          tone: neutral
          desc: Quick daily help, short captions, spellcheck, and fast rewrites.
        - name: Thinking / Pro
          badge: Recommended
          tone: accent
          desc: Messy client briefs, product pages, strategy, and spotting hidden mistakes.
        - name: Deep Research
          badge: Research
          tone: success
          desc: Studying a new client industry, local competitors, and buyer questions.
      steps:
        - title: 1. Open Chrome
          detail: Go to gemini.google.com with your work Google account.
        - title: 2. Click the Model Pill
          detail: Tap the dropdown next to Gemini or inside the prompt bar.
        - title: 3. Match the Job
          detail: Use Pro for messy client notes; switch to Fast for quick edits.
  - id: s08-privacy-switch
    kind: compare-cards
    kicker: Keep client secrets safe
    headline: Turn OFF AI training before Day 1
    lead: One leaked password or customer phone list can end your freelancing career.
    labConfig:
      leftTitle: Where to click in Gemini
      leftBadge: Activity OFF
      leftTone: accent
      leftItems:
        - 1. Click Settings (bottom-left gear icon)
        - 2. Open Gemini Apps Activity
        - 3. Click Turn Off so client drafts are not used for public training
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
    lead: Don't use a heavy slow model for tiny edits — and don't use a tiny model on steep hills.
    labConfig:
      gears:
        - gear: 1
          name: Gear 1 — Steep Hill (Pro / Thinking)
          modelTier: Gemini Pro / Thinking
          terrain: Steep mountain climb — maximum reasoning
          slopeDeg: -22
          speedSec: 3.2s
          torquePct: 96
          speedPct: 28
          useCase: Messy client briefs, full product pages, and auditing drafts for hidden factual mistakes.
          rule: Stay in Gear 1 whenever accuracy and strategy matter more than speed.
        - gear: 2
          name: Gear 2 — City Road (Balanced Everyday)
          modelTier: Balanced Default Model
          terrain: Smooth city streets — everyday drafting
          slopeDeg: -10
          speedSec: 1.9s
          torquePct: 68
          speedPct: 66
          useCase: Writing 7-day Facebook calendars, neighborly captions, and friendly client replies.
          rule: Use Gear 2 for 70% of your daily client writing once the facts are locked.
        - gear: 3
          name: Gear 3 — Flat Highway (Fast / Flash)
          modelTier: Gemini Fast / Flash
          terrain: Flat highway — instant lightweight speed
          slopeDeg: 0
          speedSec: 0.95s
          torquePct: 35
          speedPct: 98
          useCase: Fixing spelling, shortening long sentences, and brainstorming 10 quick hooks.
          rule: Shift to Fast for quick polish and cleanup — never for messy strategy.
    image:
      src: /images/brand/jo-ed/joed-moto-alpha.png
      alt: Jo-Ed riding a sport motorbike shifting gears uphill
  - id: s10-crit-brake
    kind: steps
    kicker: The Pause Brake (CRIT)
    headline: "Tell AI: Ask 3 questions first"
    lead: When a client brief is missing facts, AI invents fake prices. Hit pause before it writes.
    steps:
      - title: C — Facts (Context)
        detail: Paste the exact menu, prices, hours, and rules from the client.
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
    lead: Better input means less editing for you — copy this starter prompt for every client.
    codeBlock:
      label: Copy-ready Fact-Locked CRIT Prompt
      language: text
      copyable: true
      code: >
        FACTS: Mila's Bakeshop (Quezon City). Box of 6 Aged Cheese Brioche Ensaymada is ₱380.

        Made with 100% pure Anchor butter & real Queso de Bola. Pickup only — orders close at 3:00
        PM.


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
  - question: When should you use Gemini Pro / Thinking (Gear 1) instead of Fast / Flash (Gear 3)?
    options:
      - For sorting messy client notes, writing product pages, and catching hidden factual mistakes.
      - Only for fixing one spelling typo.
      - Never — always use the smallest model for everything.
    correctIndex: 0
    explanation: Use Pro/Thinking for heavy reasoning tasks and switch to Fast/Flash for quick everyday
      rewrites and spellchecks.
  - question: Why do we add 'Ask me 3 questions before you write' to our prompts?
    options:
      - To make the chat longer.
      - So AI stops and asks about missing facts instead of inventing fake prices or fake free
        delivery.
      - Because Gemini refuses to write without 3 questions.
    correctIndex: 1
    explanation: The Pause Brake stops AI from guessing missing details that could embarrass your client.
takeaways:
  - Always turn OFF Gemini Apps Activity and never paste passwords, phone numbers, or private IDs.
  - "Match your Gemini model to the road: Pro for steep thinking tasks, Fast for quick edits."
  - Always add the Pause Brake ('Ask me 3 questions first') so AI never guesses missing client
    prices.
---
