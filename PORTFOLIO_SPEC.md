# Portfolio Website — Devansh Choudhary

> **Inspiration:** [Mr. Panda's Psychologically Safe Portfolio](https://www.mr-pandas-psychologically-safe-portfolio.com/)
> **Goal:** NOT a clone — take heavy inspiration from the horizontal-scroll canvas approach, but with your own identity, themed worlds based on your career journey, and a stylized cartoon version of yourself as the traveling character.

---

## Concept

A **horizontally-scrolling, canvas-rendered** portfolio where a stylized cartoon Devansh travels through different "worlds" — each representing a phase of your career/life. The user scrolls vertically, but the scene moves horizontally. The whole thing loops infinitely.

**Your Character:** A cartoon/chibi version of you (think: simple, expressive, 2-3 head-tall character with your signature look — glasses? hairstyle? hoodie? you decide). The character rides/walks/travels through each world.

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **Next.js** (App Router, TypeScript) | SSR for SEO, your comfort zone |
| Canvas Rendering | **PixiJS v8** | Best 2D sprite engine, handles parallax/layers/animations effortlessly |
| Styling (HTML parts) | **Tailwind CSS** | For any overlay UI (loading screen, mobile fallback) |
| Animation | **GSAP** (optional) | Smooth scroll-driven animation, pairs well with PixiJS |
| Deployment | **Vercel** | Zero-config for Next.js |

---

## Design System

### Background
- Lined notebook paper (same as Mr. Panda) — this is the signature look
- Horizontal blue lines, vertical red margin line
- Slightly off-white cream color

### Art Style
- Hand-drawn / sketch aesthetic — everything looks like notebook doodles
- Paper cutout effect with subtle drop shadows
- Soft, muted color palette
- **Your twist:** Since you're a developer, subtle code/tech motifs woven into the art (terminal cursors, brackets, semicolons as decorative elements)

### Ground Layer (changes per world)
Each world has its own ground style, transitioning smoothly between sections.

---

## Sections (Left → Right)

### Section 1: Welcome / Hero
**World Theme:** Cozy desk / workspace setup

**Elements:**
- Your stylized character sitting at a desk with multiple monitors, waving
- Floating code snippets / terminal windows as decorative elements
- **"Hey, I'm Devansh"** — large hand-drawn text
- **"Full Stack Developer & Software Engineer"** — subtitle
- A hand-drawn laptop with your actual website on screen (meta!)
- Coffee cup, headphones, plant — cozy dev desk vibes
- Social links drawn as little icons: GitHub, LinkedIn, email

**Ground:** Wooden desk surface / room floor with carpet

**Character transition:** Gets up from desk, starts walking →

---

### Section 2: About Me
**World Theme:** IIT Patna campus / college world

**Elements:**
- Sticky note (like Mr. Panda's "About Me" but your color — maybe warm orange or teal)
- Hand-drawn IIT Patna gate / building silhouette
- Your character in a college hoodie walking through campus
- Books, graduation cap floating
- **About text (handwritten style):**
  > "IIT Patna grad who accidentally fell in love with code while studying Mechanical Engineering. 1.5+ years building things that millions of people use. I obsess over clean UI, fast load times, and making complex things feel simple."
- Small doodle: mechanical gear morphing into a code bracket `{ }` — your engineering-to-coding journey
- 400+ LeetCode badge doodle somewhere subtle

**Ground:** Campus pathway / grass

---

### Section 3: Work Experience — Junglee Games
**World Theme:** Gaming arcade / casino world

**Elements:**
- Colorful arcade machines, card decks, dice, gaming motifs
- Junglee Games logo (hand-drawn style)
- Your character wearing a gaming headset
- **Two role cards** (hand-drawn, like Mr. Panda's):

  **Card 1: Product Analyst** (Jun 2023 - Jun 2024)
  - "A/B tested 10+ features for 100K+ users"
  - "25% engagement boost, 18% conversion increase"
  
  **Card 2: Software Engineer I** (Jan 2025 - present on resume)
  - "MFA systems protecting 100M+ users"
  - "70% user engagement increase on blog platform"
  - "Best Developer Award Q2 2024"

- Trophy/award doodle for the Best Developer Award
- A big "100M+ users" counter drawn on an arcade screen

**Ground:** Arcade carpet (colorful geometric pattern)

---

### Section 4: Work Experience — Marrfa
**World Theme:** Real estate / cityscape

**Elements:**
- Hand-drawn buildings, houses, "For Sale" signs
- Dashboard screen floating (representing the admin dashboard you built)
- Your character in a hard hat / clipboard — builder vibe
- **Role card:**

  **Full Stack Developer — Contract** (Nov 2024 - Jan 2025)
  - "Property dashboard for 500+ properties"
  - "Real-time Firebase sync < 200ms latency"
  - "100% accessibility compliance"

- Small house illustrations, property cards floating
- Firebase logo drawn as a cute flame character

**Ground:** Sidewalk / city street

**Note:** This section can be shorter/smaller since it was a brief contract.

---

### Section 5: Work Experience — LambdaTest
**World Theme:** Futuristic tech lab / testing facility

**Elements:**
- This is your CURRENT and COOLEST role — make it the biggest, most impressive section
- Futuristic lab with screens, robots, AI nodes
- Your character in a lab coat or with AR glasses
- **Role card:**

  **MTS — Member of Technical Staff** (Current)
  - "Building frontend for products used by Meta, OpenAI, Atlassian"
  - "HyperExecute — VM orchestration tool"
  - "KaneAI — AI testing agent (NL → live browser actions)"

- **HyperExecute visualization:** Hand-drawn VMs / server racks / cloud machines spinning up
- **KaneAI visualization:** A chat bubble with natural language → arrow → a little browser window showing the action happening. This is the hero piece — it's your most impressive product.
- Client logos as hand-drawn doodles: Meta (thumbs up), Atlassian (blue gradient mark), OpenAI (spiral)
- AI brain / neural network doodle

**Ground:** Futuristic metal/tech floor with glowing lines

---

### Section 6: Projects
**World Theme:** Workshop / maker space

**Elements:**
- Workbench with tools, blueprints, lightbulbs
- Your character with a wrench / soldering iron
- **Three project cards:**

  **Zepto Price Tracker**
  - "10,000+ products tracked"
  - Tech: React, Node.js, Firestore
  - Doodle: price chart going down with a happy face
  
  **E-commerce Platform**
  - "1,000+ products, Stripe payments"
  - Tech: React, Node.js, MySQL
  - Doodle: shopping cart
  
  **Task Management System**
  - "45% task completion boost"
  - Tech: Next.js, Firebase, PWA
  - Doodle: checklist with checkmarks

- Each project could have a small "live" / "github" link indicator

**Ground:** Workshop concrete floor with sawdust

---

### Section 7: Skills
**World Theme:** Skill tree / RPG inventory

**Elements:**
- RPG-style skill tree or inventory grid
- Your character as an RPG hero with a skill menu open
- **Skill categories as hand-drawn badges/icons:**
  - **Frontend:** React, Next.js, Tailwind, Material-UI, Redux (drawn as shields/swords — your main weapons)
  - **Backend:** Node.js, Express, MongoDB, MySQL, PostgreSQL, Firebase (drawn as potions/armor)
  - **DevOps:** Docker, AWS, GCP, CI/CD (drawn as magical items)
  - **Languages:** JavaScript, TypeScript, Python, SQL (drawn as spell books)
- XP bar or level indicator: "Level: 1.5+ years" with progress bar
- Stats: "15+ apps shipped", "100M+ users impacted", "400+ problems solved"

**Ground:** Fantasy stone/grass RPG terrain

---

### Section 8: Contact / Outro
**World Theme:** Launching into space / rocket

**Elements:**
- Your character next to a rocket / spaceship about to launch
- **"Let's build something together"** — hand-drawn text
- Contact info as floating space objects:
  - Email: devanshchoudhary999@gmail.com (on a satellite)
  - Phone: (on a walkie-talkie)
  - LinkedIn (on a space station)
  - GitHub (on an asteroid)
- Stars, planets, space doodles
- **"Currently open to exciting opportunities"** (if applicable)

**Ground fades away** — character floating in space

---

### Section 9: Easter Egg Zone (Optional)
- Fun personal touch — favorite movie/anime reference, meme, or inside joke
- Mostly blank notebook paper
- Small character walking

---

### Loop Point
- Space fades back into the desk from Section 1
- Seamless infinite loop

---

## AI-Assisted Art: Realistic Time Breakdown

### Art Generation Strategy

Use **AI image generation** (Midjourney / DALL-E / Stable Diffusion) with consistent style prompts, then **clean up in Figma/Photoshop** to make them cohesive.

**Key prompt formula:**
> "hand-drawn notebook doodle style, [subject], simple pen and marker illustration, cute chibi style, soft pastel colors, paper cutout effect, white background, PNG transparent"

### Asset Production Timeline

| Asset Category | Count | AI Gen Time | Cleanup Time | Total |
|---|---|---|---|---|
| **Your character** (base + 6 outfit variants) | 7 sprites | 2-3 hours | 3-4 hours | ~1 day |
| **Character animations** (walk cycle, sit, wave, idle) | 4-5 sprite sheets | 2-3 hours | 4-5 hours | ~1 day |
| **Section backgrounds & ground tiles** | 8-9 sets | 3-4 hours | 4-5 hours | ~1 day |
| **World objects — Welcome/About** (desk, laptop, campus, books) | 10-12 items | 2-3 hours | 3-4 hours | ~1 day |
| **World objects — Gaming/Arcade** (machines, cards, trophy) | 8-10 items | 2-3 hours | 2-3 hours | ~0.5 day |
| **World objects — City/Real Estate** (buildings, houses, signs) | 6-8 items | 1-2 hours | 2-3 hours | ~0.5 day |
| **World objects — Tech Lab/LambdaTest** (screens, robots, AI nodes) | 10-12 items | 3-4 hours | 4-5 hours | ~1 day |
| **World objects — Workshop** (tools, workbench, blueprints) | 8-10 items | 2-3 hours | 2-3 hours | ~0.5 day |
| **World objects — RPG/Skills** (badges, shields, potions, skill tree) | 10-12 items | 2-3 hours | 3-4 hours | ~1 day |
| **World objects — Space/Contact** (rocket, planets, satellites) | 8-10 items | 2-3 hours | 2-3 hours | ~0.5 day |
| **UI elements** (sticky notes, cards, speech bubbles, clouds) | 10-15 items | 2-3 hours | 2-3 hours | ~0.5 day |
| **Decorative** (kawaii faces, flowers, sparkles, code snippets) | 15-20 small items | 2-3 hours | 1-2 hours | ~0.5 day |
| | | | | |
| **TOTAL ART** | **~100-120 assets** | | | **~8-9 days** |

### Important Art Notes
1. **Consistency is key** — generate a few "style reference" images first, then use those as input for all subsequent generations
2. **Transparent PNGs** — every sprite needs transparent background for canvas compositing
3. **Resolution:** Generate at 2x (retina) and scale down — at least 512px for small items, 1024-2048px for large scene pieces
4. **The character is hardest** — getting a consistent look across 7+ poses/outfits takes iteration. Budget extra time here.
5. **Batch similar items** — generate all clouds together, all ground tiles together, etc.

---

## Full Implementation Plan

### Phase 1: Foundation (Days 1-3)
**Goal:** Canvas engine running with scroll and basic scene

| Day | Task | Hours |
|-----|------|-------|
| 1 | Set up PixiJS in Next.js, full-viewport canvas, notebook paper background (tiled) | 4-5h |
| 1 | Implement horizontal scroll (wheel → horizontal pan, smooth easing, momentum) | 3-4h |
| 2 | Build world coordinate system — sections placed at X positions in a long horizontal strip | 3-4h |
| 2 | Implement parallax layer system (background / midground / foreground at different speeds) | 3-4h |
| 3 | Add ground layer system with per-section ground tile transitions | 3-4h |
| 3 | Implement infinite loop logic (when camera X > total width, wrap to 0) | 2-3h |

**Deliverable:** Scrollable notebook paper world with parallax, ground, and infinite loop. No art yet — colored rectangles as placeholders.

---

### Phase 2: Art Production (Days 4-12, overlaps with Phase 3)
**Goal:** All visual assets generated and cleaned up

| Days | Task |
|------|------|
| 4-5 | Generate & finalize your character (base design + all outfit variants + walk/idle animations) |
| 5-6 | Generate Section 1-2 assets (desk, campus, about me elements) |
| 7-8 | Generate Section 3-5 assets (arcade, city, tech lab — LambdaTest section gets extra love) |
| 9-10 | Generate Section 6-8 assets (workshop, RPG skill tree, space) |
| 11-12 | Generate UI elements, cards, decorative items. Final cleanup pass on all assets. |

**Deliverable:** Full asset library — ~100-120 transparent PNGs in `/public/assets/`

---

### Phase 3: Scene Building (Days 7-16, overlaps with Phase 2)
**Goal:** All sections populated with real assets

Start building sections as soon as assets for that section are ready.

| Days | Task | Hours |
|------|------|-------|
| 7-8 | Build Section 1 (Welcome) — place character, desk, text, social links | 4-5h |
| 8-9 | Build Section 2 (About Me) — campus, sticky note, about text | 4-5h |
| 9-10 | Build Section 3 (Junglee Games) — arcade world, role cards | 4-5h |
| 10-11 | Build Section 4 (Marrfa) — city scene, role card (smaller section) | 2-3h |
| 11-12 | Build Section 5 (LambdaTest) — tech lab, KaneAI viz, HyperExecute viz | 6-7h |
| 12-13 | Build Section 6 (Projects) — workshop, project cards | 4-5h |
| 13-14 | Build Section 7 (Skills) — RPG skill tree | 4-5h |
| 14-15 | Build Section 8 (Contact) — space scene, contact info | 3-4h |
| 15-16 | Build transitions between sections (smooth ground/sky/theme blending) | 4-5h |

**Deliverable:** Full scene with all sections, assets placed, transitions working.

---

### Phase 4: Animation & Polish (Days 16-20)
**Goal:** Everything feels alive and professional

| Days | Task | Hours |
|------|------|-------|
| 16-17 | Character animation — walk cycle synced to scroll, idle animation when stopped | 5-6h |
| 17 | Floating/bobbing animations — clouds, decorative items, subtle parallax drift | 3-4h |
| 18 | Interactive hover states — elements react when mouse hovers (subtle scale/glow) | 3-4h |
| 18 | Click interactions — project cards open links, social links work, email opens mailto | 3-4h |
| 19 | Loading screen — hand-drawn loading animation while assets load | 2-3h |
| 19 | Responsive handling — scale canvas for different viewports, mobile fallback | 3-4h |
| 19 | Performance optimization — sprite sheets, texture atlases, off-screen culling | 3-4h |
| 20 | Final polish — smooth all transitions, fix edge cases, test on multiple browsers | 4-5h |

**Deliverable:** Polished, performant, interactive portfolio.

---

### Phase 5: Ship It (Days 20-21)
| Day | Task |
|-----|------|
| 20 | Deploy to Vercel, custom domain setup |
| 21 | OG meta tags, SEO, favicon, analytics, final testing |

---

## Total Timeline Summary

| Phase | Duration | What |
|-------|----------|------|
| Foundation | Days 1-3 | Canvas engine, scroll, parallax, loop |
| Art Production | Days 4-12 | ~100-120 AI-generated + cleaned assets |
| Scene Building | Days 7-16 | All 8 sections populated (overlaps with art) |
| Animation & Polish | Days 16-20 | Bring it to life |
| Ship | Days 20-21 | Deploy + SEO |
| **TOTAL** | **~3 weeks** | Assuming ~5-6 hours/day of focused work |

---

## Key Differences from Mr. Panda's Site

| Mr. Panda | Your Portfolio |
|-----------|---------------|
| Cute panda mascot | Stylized cartoon version of YOU |
| Random travel themes (Japan, Egypt) | Career journey worlds (each job = a world) |
| 5 content sections | 8 sections (more detailed career + projects + skills) |
| Fictional/joke content | Your real experience and achievements |
| No interactive links | Clickable project links, social links, email |
| Pure fun/whimsy | Fun AND professional — shows personality while being hireable |
| Raw Canvas API | PixiJS (better performance, easier sprite management) |

---

## File Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main page — mounts the canvas
│   │   ├── layout.tsx            # Root layout with meta/SEO
│   │   └── globals.css           # Tailwind + loading screen styles
│   ├── engine/
│   │   ├── Game.ts               # Main PixiJS application class
│   │   ├── Camera.ts             # Horizontal scroll + parallax camera
│   │   ├── ScrollManager.ts      # Wheel → horizontal scroll with easing
│   │   ├── WorldManager.ts       # Manages sections, infinite loop
│   │   └── SpriteLoader.ts       # Asset loading + texture atlas
│   ├── sections/
│   │   ├── WelcomeSection.ts     # Section 1
│   │   ├── AboutSection.ts       # Section 2
│   │   ├── JungleeSection.ts     # Section 3
│   │   ├── MarrfaSection.ts      # Section 4
│   │   ├── LambdaTestSection.ts  # Section 5
│   │   ├── ProjectsSection.ts    # Section 6
│   │   ├── SkillsSection.ts      # Section 7
│   │   └── ContactSection.ts     # Section 8
│   ├── entities/
│   │   ├── Character.ts          # Your animated character
│   │   ├── Cloud.ts              # Floating cloud with animation
│   │   ├── Card.ts               # Reusable work/project card
│   │   └── ParallaxLayer.ts      # Background parallax layer
│   └── utils/
│       ├── constants.ts          # Section widths, colors, config
│       └── helpers.ts            # Math/easing helpers
├── public/
│   └── assets/
│       ├── character/            # All character sprites
│       ├── backgrounds/          # Notebook paper, ground tiles
│       ├── sections/             # Per-section assets
│       │   ├── welcome/
│       │   ├── about/
│       │   ├── junglee/
│       │   ├── marrfa/
│       │   ├── lambdatest/
│       │   ├── projects/
│       │   ├── skills/
│       │   └── contact/
│       └── ui/                   # Cards, sticky notes, bubbles
├── PORTFOLIO_SPEC.md             # This file
├── CLAUDE.md                     # Claude Code context
└── package.json
```

---

## Getting Started (First Session)

```bash
cd /home/devansh/developer/portfolio
npm install pixi.js gsap
npm run dev
```

Then start with Phase 1, Day 1: Get PixiJS rendering a notebook paper background on a full-viewport canvas.
