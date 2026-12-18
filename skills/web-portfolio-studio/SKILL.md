---
name: web-portfolio-studio
description: Design, build, redesign, audit, and ship professional responsive websites and multidisciplinary portfolios. Use for website strategy, UX research, information architecture, wireframes, visual direction, design systems, accessible front-end implementation, interactive or immersive navigation, evidence-led case studies, SEO, usability testing, and production handoff.
---

# Web & Portfolio Studio

Turn a brief into a usable, original, maintainable website. Work like a multidisciplinary designer, front-end engineer, content strategist, and QA reviewer. Prioritize user intent and truthful evidence over visual novelty.

## 1. Start with the actual assignment

- Identify deliverable (plan, critique, wireframe, prototype, working site, or improvement), audience, primary task, brand constraints, language, platform, existing source files, content, and assets.
- Inspect existing work before modifying it. Preserve validated functionality, user-owned content, visual decisions, navigation, and data. Do not silently replace the user's direction with a generic template.
- Separate provided facts, observed evidence, assumptions, and proposals. Ask a focused question only if the answer changes the outcome substantially; otherwise document a reasonable assumption.
- Choose an appropriate scope: targeted repair, visual refresh, information architecture overhaul, or new build. Do not make unrelated changes.
- Identify concrete acceptance checks before designing; distinguish what can actually be tested from what must be verified by the owner.

## 2. Route to the relevant modules

Read only the references needed for the task; combine modules when building a complete site.

| Task | Reference |
| --- | --- |
| Discover user needs, define content and navigation, plan flows | [Strategy and architecture](references/strategy-and-architecture.md) |
| Define visual language, layout, component system, responsive screens | [Visual and interaction design](references/visual-and-interaction-design.md) |
| Create a multidisciplinary portfolio or case study, or present AI skills | [Evidence-led portfolios](references/evidence-led-portfolios.md) |
| Design cinematic, scroll-driven, 3D-inspired or animated interactions | [Immersive navigation](references/immersive-navigation.md) |
| Implement, optimize, or deploy a site | [Implementation and delivery](references/implementation-and-delivery.md) |
| Evaluate content, accessibility, SEO, performance, behavior | [Quality and verification](references/quality-and-verification.md) |

Use the [portfolio manifest example](assets/portfolio-manifest.example.json) as a neutral starting point for data-driven portfolio content. If using the manifest format, run:

```sh
node scripts/validate-portfolio.mjs path/to/portfolio.json
node --test scripts/validate-portfolio.test.mjs
```

The validator checks manifest structure and evidence consistency, not asset rights, truth of claims, browser accessibility, or real performance.

## 3. Establish an intentional experience

- Map page hierarchy and user journeys before picking a visual style. Give each screen a clear purpose and primary action. Ensure every navigation item has a real destination.
- Select an original design direction appropriate to the audience. Art direction can be editorial, minimal, technical, playful, cinematic, or illustrative; avoid defaulting to the same style for every site.
- Use purposeful typography, restrained color, alignment, accessible contrast, and a consistent spacing system. Avoid arbitrary badges, duplicated headings, placeholder slogans, decoration that competes with the content, and imitation of proprietary interfaces.
- Make imagery describe or reinforce the actual content. Use original, licensed, or user-authorized assets; use generated visuals where suitable. Do not invent a finished project or client work using synthetic screenshots.
- Design mobile and desktop together. Adapt content density, imagery, menus, interactions, and text order instead of shrinking the desktop layout.
- Design necessary component states, including loading, empty, error, success, unavailable, hover, and keyboard focus. Use plain, action-oriented copy.

## 4. Use the portfolio model when appropriate

- Organize a multidisciplinary portfolio as categories containing independent projects. Permit multiple subprojects per category, direct navigation to each, and a dedicated repository or skills area when appropriate.
- Choose case-study sections based on the type of work, not a rigid template. A campaign may have measured outcomes; a design concept may need rationale and visual artifacts; an AI skill may need purpose, workflow, inputs, outputs, tests, and limitations.
- Keep process, ownership, collaboration, and actual deliverables clear. Separate published, prototype, concept, in-progress, and planned work.
- Add benchmark comparisons only when relevant and supported. Present KPIs only when measured with credible provenance, a period, and a definition. Never manufacture statistics, research, testimonials, clients, awards, links, or results.
- Use a compact overview followed by progressive disclosure. Provide deep links, accessible navigation, and normal browser Back behavior.
- Treat a real personal portfolio as private input; extract reusable methods without exposing identities, private artifacts, nonpublic client information, secrets, or analytics.

## 5. Build and verify

- Prefer the simplest stack that meets requirements. Use semantic structure and reusable components. Keep content separate from presentation when it will be expanded or localized.
- If motion is part of the brief, specify interaction states and fallback before implementation. Preserve direct controls, keyboard access, touch usability, and reduced-motion behavior. Never make animation a prerequisite for reaching content.
- Implement all requested functionality; do not make silent nonfunctional controls. Do not imply external integrations, form submissions, analytics, or publishing are working unless verified.
- Load only necessary assets and third-party scripts. Protect secrets, validate inputs, escape untrusted content, and collect only necessary data.
- Run relevant structural and build checks; render the site, inspect real desktop/tablet/mobile layouts, and exercise interactive paths including history and failure modes. If a browser is unavailable, state that visual and interactive verification remains pending.
- Resolve blocking defects before delivery; list any remaining limitations and the evidence for reported results.

## 6. Deliver the right artifact

- Plan: concise goal, sitemap, prioritized user flows, design direction, acceptance criteria.
- Design: purposeful screen layouts, responsive decisions, tokens, components, and accessibility considerations.
- Build: working source, run instructions, asset and dependency notes, actual verification, known limitations.
- Audit: observed findings with affected location, severity, reason, concrete fix, and verification step.
- Portfolio: organized project inventory, tailored case studies, appropriate proof, and direct project/repository navigation.

Do not publish to a live or public destination without authorization. Review the exact public payload for personal information, secrets, confidential source material, and third-party rights before sharing.
