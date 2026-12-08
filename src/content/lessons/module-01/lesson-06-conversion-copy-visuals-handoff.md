---
moduleSlug: module-01
lessonSlug: lesson-06-conversion-copy-visuals-handoff
order: 6
title: Conversion Product Copy, Anti-AI Visuals & Client Handoff
durationMinutes: 8
learningGoal: Deliver fact-locked dual-format product listings, candid zero-text base photos, and an
  action-driving 3-Line Bridge client update.
heroImage: /images/module-01/lesson-06.jpg
heroAlt: Candid 35mm morning sunlight photograph of golden brioche ensaymada topped with shredded
  cheese on pale oak
slides:
  - id: l6-s1
    kind: goal
    kicker: Lesson 6 learning goal
    headline: Pair scannable product copy with candid zero-text visuals
    lead: Shoppers skip walls of text and plastic AI graphics. Deliver crisp dual-format listings,
      documentary photos, and friction-free handoffs.
    image:
      src: /images/module-01/lesson-06.jpg
      alt: Candid 35mm morning sunlight photograph of golden brioche ensaymada topped with shredded cheese
        on pale oak
      caption: Candid 35mm daylight photography + clean HTML/Canva typography = authentic brand trust.
      badge: 8 min
  - id: l6-s2
    kind: example
    kicker: Dual-format product standard
    headline: Deliver both a 1-line mobile hook and a 50-word conversion listing
    lead: Every catalog item ships in two complementary sizes so mobile cards and product detail pages
      both convert.
    codeBlock:
      label: Aged Edam Brioche Ensaymada (Box of 6) — Dual Format
      language: text
      code: >
        One-Line Hook (Mobile Catalog / Quick-Scan):

        Traditional 18-hour fermented brioche made with pure Anchor butter and topped with sharp
        aged Queso de Bola.


        50-Word Conversion Listing (Product Detail Page):

        Stop settling for dry, margarine-filled pastries. Our slow-fermented brioche rises for 18
        hours before getting rolled in 100% pure Anchor butter and topped with generous shavings of
        aged Dutch Edam cheese. Rich, savory, and soft. Toast for 8 minutes at 150°C for the
        ultimate breakfast treat. ₱380 per box.
  - id: l6-s3
    kind: prompt
    kicker: Gear 4 Anti-AI photographic protocol
    headline: Generate candid 35mm base photos with zero baked-in text
    lead: Strip glossy plastic AI tropes. Always specify negative space so Canva or HTML typography
      breathes cleanly.
    codeBlock:
      label: Gear 4 Documentary Photo Prompt + Example
      language: text
      code: >
        [Formula]

        Candid documentary photography of [Subject], [Environment], [Lighting], shot on 35mm lens,
        f/2.8, natural grain, authentic textures, neutral color grading, negative space in [top/left
        third] for text overlay --ar 4:5 --style raw


        [Mila's Bakeshop Example]

        Candid close-up photography of a box of fresh ensaymada pastries on a rustic wooden bakery
        table, soft morning sunlight through a nearby window, aged cheese shreds clearly visible on
        golden-brown crust, shot on 35mm lens, f/2.8, shallow depth of field, authentic food
        textures, clean open space in top third for text overlay --ar 4:5
  - id: l6-s4
    kind: steps
    kicker: 5-Step Visual Production Pipeline
    headline: Separate photography generation from typography layout
    lead: Never ask an image generator to spell your headline — keep text in Canva or live HTML.
    steps:
      - title: 1. Generate clean base photo
        detail: Confirm zero letters, zero warped hands, and clear open negative space.
      - title: 2. Save raw asset
        detail: Store the high-res image inside 04_Images_and_Assets/Raw_AI_Base_Photos/.
      - title: 3. Set exact canvas size
        detail: Open 1080x1350px (feed) or 1080x1920px (Stories/Reels) in Canva.
      - title: 4. Overlay clean modern type
        detail: Place crisp sans-serif text (Inter, Plus Jakarta Sans, Montserrat) inside the negative space
          with AA contrast.
      - title: 5. Export crisp PNG
        detail: Save to 04_Images_and_Assets/Final_Canva_Overlays_PNG/ and test folder permissions in
          Incognito.
  - id: l6-s5
    kind: prompt
    kicker: Asynchronous client communication
    headline: Never send 'Let me know what you think!' — use the 3-Line Bridge
    lead: Busy owners ignore vague messages. Tell them what finished, where it lives, and the exact
      approval deadline.
    codeBlock:
      label: The 3-Line Bridge Status Update
      language: text
      code: >
        Hi [Client Name],

        1. What We Did: We finalized the 7-day social content pack for next week, focusing on
        cold-audience local engagement and Saturday's fresh batch order cutoff.

        2. Where It Is: You can review the final, fully-formatted Google Doc here: [Insert Tested
        Incognito Link].

        3. What We Need Next: Please check lines 14 and 22 to confirm the holiday opening hours. If
        everything looks good, simply reply "Approved" by Thursday 5:00 PM and we will schedule all
        assets for publishing.
    image:
      src: /images/module-01/metaphor-3-line-bridge.svg
      alt: Clean three-span bridge connecting a finished client document directly to a green approval
        check
      caption: Three clear lines bridge your finished work straight to client approval.
  - id: l6-s6
    kind: activity
    kicker: "Hands-on activity (Portfolio #3 prep)"
    headline: Draft 1 dual-format product entry + 1 3-Line Bridge email
    lead: "Build the core unit of Portfolio Piece #3 (5-Product E-Commerce Catalog & Visual Pack)."
    bullets:
      - Write a 1-line mobile hook (<=20 words) and a 50-word conversion description locked strictly
        to verified product facts.
      - Adapt the Gear 4 35mm documentary prompt with an explicit negative-space zone and zero text.
      - Draft a 3-Line Bridge message naming one exact line to check and a concrete approval
        day/time.
  - id: l6-s7
    kind: takeaways
    kicker: Key takeaways
    headline: Lock these habits before the quiz
    bullets:
      - "Ship every product in Dual Format: 1-line mobile hook + 50-word conversion listing."
      - Use Gear 4 candid 35mm prompts with zero text and overlay typography natively in Canva or
        HTML.
      - "Close every handoff with the 3-Line Bridge: What We Did, Where It Is (Incognito), and What
        We Need Next."
quiz:
  - question: Why does the Anti-AI Visual Protocol strictly forbid baked-in text inside generated images?
    options:
      - Image generators distort letters, create typos, and cannot be quickly edited for client
        revisions
      - Canva does not support PNG files
      - Social networks ban images that contain any words
    correctIndex: 0
    explanation: Keeping base photos 100% wordless eliminates spelling errors and lets you place crisp,
      editable typography in Canva or HTML.
  - question: What are the three required components of the Asynchronous 3-Line Bridge update?
    options:
      - Greeting, apology, and invoice link
      - What We Did, Where It Is (Incognito link), and What We Need Next (with approval deadline)
      - Prompt transcript, word count, and hashtag list
    correctIndex: 1
    explanation: The 3-Line Bridge removes friction so busy owners can review specific lines and reply
      'Approved' on time.
  - question: Which element must be included in a Gear 4 photographic prompt so Canva typography fits
      cleanly?
    options:
      - Neon cyberpunk glow across the whole frame
      - Explicit negative space in the top or left third for text overlay
      - A request to draw the price tag directly onto the pastry box
    correctIndex: 1
    explanation: Reserving clean negative space guarantees high-contrast, readable overlays without
      cluttering the subject.
takeaways:
  - "Deliver product copy in Dual Format: 1-line mobile hook + 50-word detail listing."
  - Generate candid 35mm base photos with negative space and zero baked-in text.
  - End every delivery with the 3-Line Bridge and a clear approval deadline.
---
