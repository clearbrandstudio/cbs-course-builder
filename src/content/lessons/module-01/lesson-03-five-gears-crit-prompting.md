---
moduleSlug: module-01
lessonSlug: lesson-03-five-gears-crit-prompting
order: 3
title: The 5-Gear Prompting Transmission & CRIT Brake
durationMinutes: 9
learningGoal: Match the right prompting gear to each production stage and stop AI hallucinations
  with CRIT before drafting starts.
heroImage: /images/module-01/lesson-03.png
heroAlt: Five precision brushed-aluminum and matte cobalt gear rings arranged diagonally on a sunlit
  studio surface
slides:
  - id: l3-s1
    kind: goal
    kicker: Lesson 3 learning goal
    headline: Stop using one vague prompt for every stage of work
    lead: Shift deliberately through five prompting gears and engage the CRIT interview brake so AI
      never guesses missing client facts.
    image:
      src: /images/module-01/lesson-03.png
      alt: Five precision brushed-aluminum and matte cobalt gear rings arranged diagonally on a sunlit
        studio surface
      caption: "Shift gears cleanly: Extract -> Research -> Draft -> Direct Visuals -> Adversarial Audit."
      badge: 9 min
  - id: l3-s1b
    kind: lab-moto
    kicker: Interactive AI Model Analogy — Motorcycle Gearbox
    headline: "Why AI has different models: shift gears for the hill ahead"
    lead: Click Gear 1 to Gear 4 live on Google Meet to watch the motorcycle climb steep hills versus
      cruise flat highways.
    labConfig:
      gears:
        - gear: 1
          name: Gear 1 — Max Torque Climb
          modelTier: Heavy Deep-Thinking Model (Pro / Max Reasoning)
          terrain: Steep uphill climb (heavy complex work)
          slopeDeg: -22
          speedSec: 3.2s
          torquePct: 96
          speedPct: 24
          useCase: Full product-page strategy, auditing messy 20-page briefs, complex conversion architecture,
            and deep QA.
          rule: Use when accuracy and deep thinking matter more than speed — never waste heavy torque on tiny
            captions.
        - gear: 2
          name: Gear 2 — Balanced Hill Climb
          modelTier: Balanced Mid-High Model (Standard Pro / Sonnet)
          terrain: Rolling hills (structured creative production)
          slopeDeg: -12
          speedSec: 2.1s
          torquePct: 74
          speedPct: 54
          useCase: Writing 7-day H-V-A social calendars, 50-word conversion product pages, and CRIT
            interviews.
          rule: Your daily workhorse gear — strong writing craft plus tight adherence to your Facts Sandbox.
        - gear: 3
          name: Gear 3 — Fast Steady Cruise
          modelTier: Fast Everyday Model (Flash)
          terrain: Gentle incline (high-speed batch drafting)
          slopeDeg: -4
          speedSec: 1.2s
          torquePct: 48
          speedPct: 80
          useCase: Repurposing 1 approved post into 5 channels, brainstorming 20 hook angles, and summarizing
            voice notes.
          rule: Fast, low-cost leverage once your facts and winning structure are already locked.
        - gear: 4
          name: Gear 4 — Top-Speed Flat Highway
          modelTier: Ultra-Light Speed Model (Flash-Lite)
          terrain: Open flat highway (instant micro-tasks)
          slopeDeg: 0
          speedSec: 0.6s
          torquePct: 22
          speedPct: 98
          useCase: Spelling checks, formatting bullets, counting words (<18/sentence), and tagging simple
            lists.
          rule: Never climb a steep strategy hill in 4th gear — you will stall and get robotic hallucinations.
  - id: l3-s2
    kind: steps
    kicker: The 5-gear transmission
    headline: Match each gear to its exact production job
    lead: Never mix creative drafting with raw fact extraction.
    steps:
      - title: "Gear 1: Low Torque (Extraction & Cleanup)"
        detail: Ingest messy notes into verified facts and [ASK CLIENT] flags. Zero creativity allowed.
      - title: "Gear 2: Research & Angle Discovery"
        detail: Mine real customer reviews and complaints for visceral pain points and everyday buyer words.
      - title: "Gear 3: Drafting & Volume Production"
        detail: Run R-G-A-F + Facts Sandbox + Negative Constraints to draft Hook-Value-Action copy.
      - title: "Gear 4: Visual Art Direction"
        detail: Generate candid 35mm base photos with negative space and zero baked-in text.
      - title: "Gear 5: Adversarial Audit & QA"
        detail: Turn the AI into a ruthless senior editor to hunt clichés, long sentences, and
          hallucinations.
  - id: l3-s3
    kind: table
    kicker: The CRIT anti-guessing brake
    headline: Force AI to interview you before writing a single line
    lead: When a client brief is incomplete, CRIT stops the model from inventing prices, discounts, or
      delivery promises.
    table:
      caption: CRIT Framework breakdown (Context, Role, Interview, Task)
      headers:
        - Letter
        - Meaning
        - Operational rule
      rows:
        - - C
          - Context
          - Paste raw facts anchored strictly to the Client Fact Sheet. Unlisted facts do not exist.
        - - R
          - Role
          - Assign a sharp specialist identity (e.g., Direct-Response Copywriter, Grade-8 tone).
        - - I
          - Interview (The Brake)
          - Order AI to pause and ask 3–5 clarifying questions before drafting. Flag unknowns [ASK
            CLIENT].
        - - T
          - Task
          - Execute H-V-A copy rules and negative constraints only after the interview is answered.
      highlightLastRow: false
    image:
      src: /images/module-01/metaphor-crit-brake.png
      alt: Locked client fact vault passing through an amber interview pause brake before green verified
        output
      caption: CRIT hits pause so AI asks 3–5 questions instead of guessing.
  - id: l3-s4
    kind: prompt
    kicker: Copy-paste CRIT starter
    headline: Real CRIT prompt for Mila's Neighborhood Bakeshop
    lead: Use this exact template whenever raw client notes have gaps.
    codeBlock:
      label: CRIT Starter Prompt (Mila's Bakeshop)
      language: text
      code: >
        [CONTEXT]

        Client: Mila's Neighborhood Bakeshop (Quezon City)

        Product: Handcrafted Brioche Ensaymada (Box of 6 for ₱380; Box of 12 for ₱720)

        Core Fact Sheet: 100% pure Anchor butter, 18-hour fermented brioche, topped with aged Queso
        de Bola shreds. In-store pickup 8:00 AM - 6:00 PM; customer books courier pickup
        (Grab/Lalamove). Batch closes 3:00 PM.


        [ROLE]

        You are a Senior Direct-Response Copywriter for Clear Brand Studio. Write in grounded,
        Grade-8 conversational English with zero corporate jargon.


        [INTERVIEW]

        Pause and review the context above. Ask me 3 to 5 targeted clarifying questions about
        missing customer objections, target audience priorities, or logistics. Do not write the
        final posts until I answer.


        [TASK - AFTER INTERVIEW]

        Write three (3) Hook-Value-Action (H-V-A) feed posts: Grade-8 readability, under 18 words
        per sentence, zero banned buzzwords (no delve, elevate, game-changer, seamless, tapestry).
  - id: l3-s5
    kind: prompt
    kicker: Gear 3 XML master template
    headline: Fence client facts inside strict XML parsing tags
    lead: XML blocks prevent the model from blurring your verified facts with creative license.
    codeBlock:
      label: R-G-A-F + XML Facts Sandbox Template
      language: xml
      code: >
        <system_prompt>
          <role>Direct-Response Copywriter for Clear Brand Studio. Grade-8 English, active voice, zero hype.</role>
          <goal>Write 3 H-V-A posts: Post A (Pain-Point), Post B (18-hr Craft), Post C (Before vs. After).</goal>
          <audience>Busy local buyers who scroll fast and hate robotic sales buzzwords.</audience>
          <facts_sandbox>
            Mila's Neighborhood Bakeshop (Quezon City). Box of 6: ₱380; Box of 12: ₱720.
            100% Pure Anchor Butter, 18-hr brioche, aged Queso de Bola. Zero preservatives/margarine.
            Shelf life: 3 days room temp, 10 days chilled. Reheat 8 mins at 150°C.
            Baked 5:00 AM daily. Pickup 8 AM–6 PM; customer books Grab/Lalamove. Orders close 3:00 PM.
          </facts_sandbox>
          <negative_constraints>
            1. Never use: delve, game-changer, elevate, unlock, testament, tapestry, seamless, nestled.
            2. Never invent discounts, free shipping, reviews, or health claims.
            3. Max sentence length: 18 words. No intro filler.
          </negative_constraints>
          <output_format>Target Visual (zero text) + Hook (<=12 words) + 3 Fact Bullets + 1 Clear CTA.</output_format>
        </system_prompt>
  - id: l3-s6
    kind: activity
    kicker: Hands-on activity
    headline: Run Gear 1 + CRIT on a messy bakery note
    lead: Practice stopping hallucinations before drafting a single caption.
    steps:
      - title: Copy the CRIT starter prompt
        detail: Paste it into Gemini or Claude with a 3-sentence rough brief missing cutoff times or
          pricing.
      - title: Inspect the AI's interview questions
        detail: Confirm the model paused without writing posts and asked 3–5 concrete questions.
      - title: Log missing client data
        detail: Write at least 3 [ASK CLIENT] items you would confirm before shifting into Gear 3.
  - id: l3-s7
    kind: takeaways
    kicker: Key takeaways
    headline: Lock these habits before the quiz
    bullets:
      - Gear 1 forbids creativity — extract verified facts and flag gaps as [ASK CLIENT].
      - Use CRIT's Interview step as an operational brake so AI asks before guessing.
      - Wrap verified client details inside <facts_sandbox> XML tags during Gear 3 drafting.
      - Gear 4 creates zero-text photos; Gear 5 stress-tests drafts as a Ruthless Editor.
quiz:
  - question: Which gear in the 5-Gear Prompting Transmission forbids creativity and outputs [ASK
      CLIENT] flags?
    options:
      - "Gear 1: Low Torque (Extraction & Cleanup)"
      - "Gear 3: Drafting & Volume Production"
      - "Gear 4: Visual Art Direction"
    correctIndex: 0
    explanation: Gear 1 cleans chaotic transcripts and spreadsheets with 100% factual fidelity and zero
      creative invention.
  - question: What is the exact job of the 'I' (Interview) step in the CRIT framework?
    options:
      - Interviewing the client on Zoom for 90 minutes
      - Forcing the AI to pause and ask 3–5 clarifying questions before drafting copy
      - Inserting 5 hashtags into every social caption
    correctIndex: 1
    explanation: The Interview step acts as an anti-hallucination brake so the model flags missing data
      instead of guessing.
  - question: Why does the Gear 3 Master Prompt place client details inside <facts_sandbox> tags?
    options:
      - To make the prompt look more technical to clients
      - To separate strict factual boundaries from creative instructions and block hallucinations
      - Because Google Docs requires XML to render bullet lists
    correctIndex: 1
    explanation: XML tags create an airtight boundary telling the model that any fact outside the
      sandbox is forbidden.
takeaways:
  - Shift deliberately across all 5 Gears instead of reusing one vague prompt.
  - Let CRIT interview you first whenever a brief is incomplete.
  - Fence verified details inside <facts_sandbox> and ban clichés in <negative_constraints>.
---
