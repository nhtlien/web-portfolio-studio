# Web & Portfolio Studio

An AI agent skill for designing, building, improving, and auditing professional websites and multidisciplinary portfolios. It connects UX strategy, original visual design, accessible front-end engineering, immersive interactions, structured project storytelling, and evidence-based verification.

## Capabilities

- Strategic discovery, audience needs, research planning, journeys, navigation and wireframes
- Responsive visual systems, typography, layouts, components, microcopy and prototypes
- Website and front-end implementation, redesign, SEO, performance and delivery
- Multidisciplinary portfolio architecture with categories, independent projects and reusable case-study formats
- Optional cinematic navigation, gesture handling, deep links, focus restoration and reduced-motion fallbacks
- Evidence integrity: appropriate benchmarks, measured KPIs, status and validation without forcing the same sections onto every project

## Start here

Read [SKILL.md](skills/web-portfolio-studio/SKILL.md). The skill includes focused references, an entirely fictional example manifest, and an optional zero-dependency JavaScript validator.

Use the whole `skills/web-portfolio-studio` directory in an agent environment that supports Agent Skills. Keep its references and scripts alongside `SKILL.md`. Follow your agent client's instructions for importing or adding a local skill. In environments that support explicit invocation, request the skill by its name.

Example requests:

- "Design a responsive portfolio with categories for creative, web, and technology work. Use only the evidence I provide."
- "Audit this website's navigation, visual hierarchy, accessibility, and mobile behavior. Prioritize actionable fixes."
- "Build a cinematic portfolio prototype where one deliberate scroll gesture moves to the next scene. Include direct navigation and a reduced-motion fallback."
- "Document this reusable AI skill as a portfolio project. Do not invent metrics or benchmarks."

## Optional manifest validation

From the skill directory, with a modern Node.js runtime:

```sh
node scripts/validate-portfolio.mjs assets/portfolio-manifest.example.json
node --test scripts/validate-portfolio.test.mjs
```

The example manifest contains fictional data, intentionally uses different sections for different kinds of projects, and does not invent performance metrics. The validator checks data structure and evidence-field consistency; it cannot establish that evidence is accurate or that a rendered site is accessible.

## Privacy and quality

The skill contains reusable methods and fictional examples only. Do not use it to reveal personal information, private portfolio material, confidential client assets, credentials, or nonpublic metrics. Design claims and implementation results should always be grounded in evidence actually available to the agent.

This is an instructional skill, not a hosted website builder or certification tool. Its effectiveness depends on the agent, available tools, project inputs, and verification performed. Browser-level behavior must be evaluated on any site it produces.

