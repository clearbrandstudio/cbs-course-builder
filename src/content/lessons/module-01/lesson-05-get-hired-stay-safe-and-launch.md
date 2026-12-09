---
moduleSlug: module-01
lessonSlug: lesson-05-get-hired-stay-safe-and-launch
order: 5
title: Get Hired, Stay Safe & Launch
durationMinutes: 12
learningGoal: Build your first portfolio sample in 60 minutes, win Upwork replies in 5 lines, block
  4 beginner scams, and keep your Day-1 Cheat Sheet.
heroImage: /images/module-01/lesson-05.png
heroAlt: Jo-Ed sealing glowing skills inside a glass jar next to a study table
slides:
  - id: s22-sprint-timer
    kind: lab-timer
    kicker: Graduation drill
    headline: Your 60-minute practice sprint
    lead: Build 1 complete client sample pack from scratch to prove you are ready for paid work.
    bullets:
      - "0–15 min: Pick 1 real local shop (bakery, cafe, or salon) and list 5 real facts."
      - "15–35 min: Draft 3 Facebook posts (60/30/10) + 1 scannable mobile product card."
      - "35–50 min: Pair with clean daylight visuals and run the 4-step quality check."
      - "50–60 min: Drop into Folder 03_Ready_For_Client and test the link in Incognito."
    labConfig:
      presets:
        - label: 15m Facts
          seconds: 900
        - label: 20m Draft
          seconds: 1200
        - label: 15m Visuals
          seconds: 900
        - label: 60m Full Sprint
          seconds: 3600
    image:
      src: /images/brand/jo-ed/joed-sprint-alpha.png
      alt: Jo-Ed running forward cheerfully holding a stopwatch and clean sample pack
  - id: s23-scorecard
    kind: lab-scorecard
    kicker: How we grade your work
    headline: Score 80+ points to graduate
    lead: "Rule #1: One invented price, fake delivery promise, or locked link is an instant fail."
    labConfig:
      passingScore: 80
      criteria:
        - name: Zero Fake Facts or Prices
          maxPoints: 30
          penalty: 30
          autoFail: true
          trigger: Invented price, fake free delivery, or wrong business hours.
        - name: Plain Human English
          maxPoints: 20
          penalty: 10
          autoFail: false
          trigger: Left robot words (delve, tapestry, elevate, seamless) in draft.
        - name: Clean Mobile Spacing & Hook
          maxPoints: 20
          penalty: 10
          autoFail: false
          trigger: Long wall of text or weak opening hook over 12 words.
        - name: Safe-Zone Daylight Visual
          maxPoints: 15
          penalty: 10
          autoFail: false
          trigger: Plastic glowing AI slop, garbled AI text, or text covered by phone UI.
        - name: Tested Incognito Share Link
          maxPoints: 15
          penalty: 15
          autoFail: true
          trigger: Client hits 'Request Access' on your Google Drive folder.
  - id: s24-upwork-proposal
    kind: prompt
    kicker: How to win replies on Upwork
    headline: Send 5 sharp lines — not a 500-word essay
    lead: Clients skim proposals in 5 seconds. Lead with proof and 1 smart question.
    codeBlock:
      label: Copy-ready 5-Line Upwork Proposal
      language: text
      copyable: true
      code: >
        Hi [Client Name],


        1. I saw you need weekly social posts for your [bakery / salon / shop].

        2. I built a 7-day sample pack for a similar shop — view it here: [Tested Private-Window
        Link]

        3. Every post uses plain human writing, verified facts, and clean mobile spacing.

        4. Quick question: Do you already have a menu/price sheet I can pull facts from?

        5. Happy to do a quick 10-minute chat this week if you like the sample.
  - id: s25-scam-survival
    kind: concept
    theme: dark
    kicker: Protect yourself & your money
    headline: Get paid safely — block 4 scams
    lead: "Never move off Upwork before a contract is funded. PH / SEA payout path: Upwork → Wise /
      Payoneer / Local Bank (GCash, BPI, BDO)."
    bullets:
      - 1. "Message me on Telegram / WhatsApp right now." → Instant scam. Stay inside Upwork chat.
      - 2. "Pay a small registration or software fee first." → Real clients NEVER charge you to work.
      - 3. "Cash this check and buy a laptop from our vendor." → Fake check fraud. Block and report.
      - 4. "Do 20 posts for free as a test before we hire you." → Share your sample pack or quote a
        small paid test.
    image:
      src: /images/brand/jo-ed/joed-scam-dark-alpha.png
      alt: Jo-Ed holding a protective red shield blocking a suspicious chat message
  - id: s26-pushback-scripts
    kind: compare-cards
    kicker: Real client scripts
    headline: What to reply when a client pushes back
    lead: Stay calm, stay polite, and protect your hourly rate without getting defensive.
    labConfig:
      leftTitle: 'Client: "Can you do $3/hr?"'
      leftBadge: Protect your rate
      leftTone: warning
      leftItems:
        - '"I understand budget matters! My full weekly pack is $17/hr because it includes
          fact-checking and clean visuals."'
        - '"If you want to start smaller, we can do a fixed 3-post starter pack for $75."'
      rightTitle: "Client: \"I don't like this draft.\""
      rightBadge: Fix fast & calm
      rightTone: accent
      rightItems:
        - '"Thank you for telling me early! To get this spot-on, which part feels off — the tone,
          the offer, or the layout?"'
        - '"Send me 1 post you love and I will update it by tomorrow."'
  - id: s27-cheat-sheet
    kind: cheat-sheet
    kicker: Screenshot & save this card
    headline: Your 1-Page Day-1 Cheat Sheet
    lead: Pin these 4 daily habits next to your desk before every client session.
    labConfig:
      quadrants:
        - title: 1. PROMPT
          tone: accent
          items:
            - Turn Gemini Activity OFF
            - Pick the right Gemini gear
            - 'Always say: "Ask 3 questions first"'
        - title: 2. CHECK
          tone: danger
          items:
            - Delete the 6 robot words
            - Match every price & hour
            - Read out loud (<18 words/sentence)
        - title: 3. DESIGN
          tone: warning
          items:
            - 35mm daylight photo, zero AI text
            - Add bold high-contrast text in Canva
            - Keep TikTok bottom & right clear
        - title: 4. SHIP & GET PAID
          tone: success
          items:
            - Test link in Private Window
            - Send the 3-Line Client Update
            - Never move to Telegram before funding
    image:
      src: /images/brand/jo-ed/joed-bottle-alpha.png
      alt: Jo-Ed happily sealing glowing workflow gears inside a glass jar
quiz:
  - question: A new Upwork job poster tells you to message their 'HR Manager on Telegram' and pay $25
      for work software. What do you do?
    options:
      - Pay the $25 quickly so you don't lose the job.
      - Block and report immediately — real clients stay on Upwork until funded and never charge you
        fees.
      - Send them your ID photo first to verify.
    correctIndex: 1
    explanation: Moving to Telegram before a contract is funded and asking for upfront fees are the two
      most common beginner scams.
  - question: A client asks if you can lower your rate to $3/hr. What is the best calm reply?
    options:
      - Accept $3/hr so you get a review.
      - Ignore them angrily.
      - Explain your $17/hr rate covers fact-checked posts + visuals, and offer a smaller fixed $75
        starter pack instead.
    correctIndex: 2
    explanation: Never slash your hourly rate; instead, reduce the scope into a smaller fixed starter pack.
  - question: What should lead your 5-line Upwork proposal?
    options:
      - Your life story and 3 paragraphs about how hardworking you are.
      - A tested Private-Window link to 1 relevant sample pack + 1 smart question about their shop.
      - A list of 25 random skills you are willing to try.
    correctIndex: 1
    explanation: Busy clients skim proposals in 5 seconds — real proof plus one thoughtful question gets
      replies.
takeaways:
  - One verified sample pack beats a 500-word resume — send 5 sharp lines and a tested link.
  - Never move to Telegram or pay upfront fees before a contract is funded on Upwork.
  - "Pin your 1-Page Day-1 Cheat Sheet: Prompt → Check → Design → Ship & Get Paid."
---
