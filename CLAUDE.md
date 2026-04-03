@AGENTS.md

# Portfolio Project

## What This Is
A horizontally-scrolling, canvas-rendered personal portfolio website inspired by [Mr. Panda's Psychologically Safe Portfolio](https://www.mr-pandas-psychologically-safe-portfolio.com/). See `PORTFOLIO_SPEC.md` for the full design spec.

## Owner
Devansh Choudhary — Full Stack Developer. Currently MTS at LambdaTest (HyperExecute, KaneAI). Previously Junglee Games, Marrfa. IIT Patna grad.

## Tech Stack
- **Next.js** (App Router, TypeScript)
- **Tailwind CSS** for any HTML-level styling
- **PixiJS v8** for canvas rendering (sprites, parallax, animations)
- **GSAP** (optional) for scroll-driven animations
- All visuals rendered on a single full-viewport `<canvas>` element

## Key Architecture
- One continuous horizontal scene rendered on canvas via PixiJS
- Vertical mouse wheel → horizontal scroll with smooth easing + infinite loop
- Stylized cartoon Devansh travels through career-themed worlds
- Parallax layers: background (slow) / midground / foreground (1:1)
- 8 sections: Welcome → About (IIT) → Junglee Games → Marrfa → LambdaTest → Projects → Skills (RPG) → Contact (Space)
- Engine code in `src/engine/`, section code in `src/sections/`, shared entities in `src/entities/`

## Art Style
- Hand-drawn notebook paper aesthetic (lined paper, red margin)
- All sprites look hand-drawn with visible pen/marker strokes
- Paper cutout / pop-up book effect with subtle drop shadows
- Soft, muted pastel color palette
- AI-generated art (Midjourney/DALL-E) cleaned up for consistency

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint

## Important Notes
- ~100-120 art assets needed — AI-generated + manual cleanup
- Performance: use texture atlases, off-screen culling, sprite sheets
- Keep canvas/PixiJS logic separate from React components
- Read Next.js docs from `node_modules/next/dist/docs/` before using any Next.js APIs
- Full spec with section details, asset list, and timeline: `PORTFOLIO_SPEC.md`
