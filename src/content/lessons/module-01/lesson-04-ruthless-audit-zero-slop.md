---
moduleSlug: module-01
lessonSlug: lesson-04-ruthless-audit-zero-slop
order: 4
title: The 4-Pass Ruthless Audit & Zero-Slop Editing
durationMinutes: 9
learningGoal: Execute the 4-Pass mechanical inspection to strip AI clichés, eliminate factual
  hallucinations, and enforce Grade-8 clarity.
heroImage: /images/module-01/lesson-04.svg
heroAlt: Sharpened crimson red editing pencil resting diagonally on blank cream cotton sheets beside
  brass clips and magnifier
slides:
  - id: l4-s1
    kind: goal
    kicker: Lesson 4 learning goal
    headline: Editing is a 4-pass mechanical inspection, never a gut feeling
    lead: Smooth AI paragraphs hide corporate fluff and fatal pricing errors. Run every draft through
      four strict passes before handoff.
    image:
      src: /images/module-01/lesson-04.svg
      alt: Sharpened crimson red editing pencil resting diagonally on blank cream cotton sheets beside
        brass clips and magnifier
      caption: Pass 1 Lexical Sweep -> Pass 2 Fact-Lock -> Pass 3 Read-Aloud -> Pass 4 Incognito Gate.
      badge: 9 min
  - id: l4-s2
    kind: steps
    kicker: The 4-pass audit protocol
    headline: Run all four passes in order on every deliverable
    lead: Skip one pass and client-breaking errors slip straight into production.
    steps:
      - title: "Pass 1: Lexical Sweep"
        detail: Hunt and delete banned robot words like delve, elevate, tapestry, seamless, nestled, and
          game-changer.
      - title: "Pass 2: Fact-Lock Audit"
        detail: Compare every price, hour, and ingredient side-by-side against the Fact Sheet. Mark gaps
          [ASK CLIENT].
      - title: "Pass 3: Read-Aloud Rhythm"
        detail: Read aloud at normal speed. Cut any sentence over 18 words. Enforce active voice and Grade-8
          English.
      - title: "Pass 4: Technical & Incognito Gate"
        detail: Verify 1080x1350 / 1080x1920 specs, zero baked-in image text, and test all Drive links in
          Incognito.
    image:
      src: /images/module-01/metaphor-four-pass-gate.svg
      alt: Four sequential quality inspection gates filtering clichés, hallucinations, long sentences, and
        broken links
      caption: Every deliverable passes all 4 gates before reaching the client.
  - id: l4-s3
    kind: lab-flipcards
    kicker: Interactive Word-Swap Lab
    headline: Flip each banned robot cliché to reveal its Grade-8 human swap
    lead: Click any chip below to practice Pass 1 Lexical Sweep replacements.
    labConfig:
      cards:
        - front: Delve / Delving
          why: Classic LLM transition nobody speaks aloud.
          back: Dig in, look at, check out
        - front: Game-changer
          why: Empty hype that names zero concrete benefit.
          back: Saves 2 hours, cuts costs
        - front: Elevate / Elevating
          why: Corporate fluff trying to sound fancy.
          back: Improve, upgrade, sharpen
        - front: Unlock potential
          why: Cheap self-help cliché that hurts trust.
          back: Get, start using, find
        - front: Testament to
          why: Stiff, heavy essay phrasing.
          back: Proof that, clear sign that
        - front: Rich tapestry
          why: Instant LLM giveaway.
          back: Mix of, blend of, variety of
        - front: Seamless / Seamlessly
          why: Overused tech buzzword buyers ignore.
          back: Easy, smooth, hassle-free
        - front: Furthermore / Moreover
          why: Academic connectors that kill rhythm.
          back: Also, plus, on top of that
        - front: Nestled in the heart
          why: Pompous brochure cliché.
          back: Located at, based in, right along
        - front: Look no further!
          why: Cheesy late-night infomercial line.
          back: Cut entirely — state the offer
  - id: l4-s4
    kind: lab-xray
    kicker: Interactive Scroll-Stopper Lab & Red-Pen Audit
    headline: Vote on the feed post, then click Reveal X-Ray Audit
    lead: Spot why Post A fails an agency audit while Post B passes every Grade-8 and Fact-Lock check.
    labConfig:
      brand: Mila's Neighborhood Bakeshop
      metaA: Quezon City, just now
      metaB: Quezon City, just now
      postAPlain: In today's fast-paced world, finding an authentic culinary treat can be an uphill
        battle. Look no further! Nestled in the vibrant culinary tapestry of Quezon City, Mila's is
        proud to unveil our game-changing ensaymada. Elevating your morning seamlessly — plus we
        offer convenient home delivery straight to your doorstep!
      postBPlain: Most ensaymada uses margarine and artificial flavor. We use 100% pure butter. Slow-rise
        brioche fermented 18 hours, pure Anchor butter, aged Queso de Bola. Box of 6 is ₱380; box of
        12 is ₱720. Orders close daily at 3:00 PM — DM us and book Grab/Lalamove pickup.
      findingsA:
        - "Banned fillers: 'In today's fast-paced world', 'Look no further!', 'Nestled', 'tapestry',
          'game-changing', 'elevating', 'seamlessly'."
        - "AUTO-FAIL HALLUCINATION: Claims 'convenient home delivery straight to your doorstep' —
          Fact Sheet requires customer-booked Grab/Lalamove pickup."
        - "Vague copy: Hides actual cheese (aged Queso de Bola) and skips exact box pricing."
      findingsB:
        - 12-word fact-locked hook contrasts real butter against margarine with zero clickbait.
        - "100% verified specs: 18-hr fermentation, pure Anchor butter, aged Queso de Bola, ₱380 /
          ₱720."
        - Clear single CTA with accurate 3:00 PM cutoff and Grab/Lalamove pickup rule.
  - id: l4-s5
    kind: concept
    kicker: 6 Auto-Fail Red Lines
    headline: One red-line error triggers instant rejection without review
    lead: Check these six red lines plus the 13-Point QA Checklist before every Operations Manager
      handoff.
    bullets:
      - "1. Hallucinated Claims: Any invented price, discount, ingredient, address, or delivery
        policy."
      - "2. Raw AI Submissions: Pasting unedited chat intros ('Sure, here are your posts') or raw
        markdown."
      - "3. Baked-In Image Text: Submitting warped AI-rendered letters instead of clean Canva
        typography."
      - "4. Restricted Links: Google Doc or Drive links that ask for permission in an Incognito
        window."
      - "5. Missing Compliance: Omitting fact logs, naming format
        (CLIENT_PROJECT_DELIVERABLE_DATE_V[X]), or [ASK CLIENT] flags."
      - "6. Shared Credentials: Sharing Upwork profiles, Google accounts, or client logins across
        operators."
    callout:
      title: 13-Point Agency Checklist Rule
      body: Average sentence length stays 8–14 words (zero over 18), hooks stay <=12 words, exactly 1 CTA
        per post, and every link opens in Incognito.
      tone: danger
  - id: l4-s6
    kind: activity
    kicker: Hands-on red-pen drill
    headline: Audit and rewrite this 3-sentence AI paragraph
    lead: Find 3 banned words, 1 sentence over 18 words, and 1 unverified claim.
    callout:
      title: Target passing rewrite
      body: Fresh out of the oven at 5:00 AM in Quezon City. Pure Anchor butter, 18-hour brioche, and aged
        Queso de Bola. DM your box size before 3:00 PM and book your courier.
      tone: success
    codeBlock:
      label: Flawed practice draft (Mila's Bakeshop)
      language: text
      code: >
        Delve into our seamless morning pastries nestled in Quezon City, crafted with imported
        ingredients that elevate every family breakfast with free express delivery across Metro
        Manila before noon.
  - id: l4-s7
    kind: takeaways
    kicker: Key takeaways
    headline: Lock these habits before the quiz
    bullets:
      - "Run all 4 Passes mechanically: Lexical Sweep, Fact-Lock, Read-Aloud (<18 words), and
        Technical/Incognito Gate."
      - One hallucinated delivery claim or restricted Drive link is an instant Auto-Fail.
      - Zero text belongs inside AI-generated base photos — always overlay text in Canva or HTML.
quiz:
  - question: In Mila's Bakeshop flawed draft, which mistake is an Auto-Fail factual hallucination?
    options:
      - Using the word 'ensaymada' twice
      - Claiming the shop offers in-house home delivery when customers must book Grab/Lalamove
      - Mentioning Quezon City as the bakery location
    correctIndex: 1
    explanation: Inventing a delivery fleet contradicts the Client Fact Sheet and creates immediate
      operational disputes.
  - question: What is the maximum allowed sentence length during Pass 3 (Read-Aloud Rhythm Check)?
    options:
      - 18 words maximum (target average 8–14 words)
      - 35 words maximum
      - No limit as long as grammar is formal
    correctIndex: 0
    explanation: Sentences over 18 words break conversational flow and fail the Grade-8 readability standard.
  - question: How must every Google Doc and Drive folder link be verified in Pass 4?
    options:
      - Click it while signed into your own Google account
      - Open the link in an Incognito / Private browser window to confirm zero login prompts
      - Check that the file name has spaces
    correctIndex: 1
    explanation: Testing in an Incognito window guarantees clients and QA managers never hit a 'Request
      Access' wall.
takeaways:
  - Follow all 4 Passes mechanically instead of trusting gut feelings.
  - Never ship banned clichés, >18-word sentences, or unverified claims.
  - Test every deliverable link in an Incognito window before submission.
---
