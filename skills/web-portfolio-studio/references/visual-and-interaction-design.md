# Visual and interaction design

## Art direction first

Define the audience's desired impression, content character, brand constraints, and visual reference principles. Consider two genuinely distinct directions when the choice is unresolved; explain tradeoffs. Select the direction that supports the content and primary task. Use references for design principles rather than cloning someone else's interface. A distinctive identity is a system, not a collection of decorative effects.

### Visual system

- Establish semantic color tokens for background, surface, foreground, muted text, brand, accent, borders, and status. Recheck foreground/background combinations in light and dark states.
- Choose a readable type family and a coherent scale; use size, weight, line height, and width to create hierarchy. Aim for comfortable body text and prevent long headings from colliding or wrapping badly.
- Establish spacing increments, container widths, alignment, and desktop/mobile grids. Use empty space deliberately; group related content; align peers; distinguish primary and secondary actions.
- Define component states and variations rather than styling each page independently. Name tokens by purpose instead of hard-coding color values.
- Use image composition suited to the layout. Reserve room for headings only when the design requires an overlay; avoid synthetic text in illustrative assets. Favor originals, rights-cleared photos, or generated illustrations. Provide appropriate alternative text for informative visuals and hide purely decorative ones from assistive technology.

## Component specification

For each component, define purpose, data, hierarchy, variants, interaction, keyboard behavior, focus, responsive handling, disabled/loading/error/empty states where applicable, and visual feedback. Use real links for navigation, buttons for actions, and native controls unless there is a good reason not to. Show labels at the point of action.

Typical reusable patterns: header and navigation, footer, project card, category overview, list and filters, case-study hero, image gallery, disclosure panel, tabs, dialog, contact form, success/error feedback. Do not create a component if a simple semantic element is enough.

## Responsive planning

Use content-driven breakpoints and fluid measurements. At representative widths (e.g. 360, 390, 768, 1024, 1440 CSS pixels), inspect actual composition rather than relying on nominal device names. Keep readable text, essential navigation, tap areas, and image focal points. Avoid clipped text, overflow, tiny targets, and hidden access to projects. Include portrait/landscape or short-height checks when a full-screen visual experience depends on viewport height.

For Figma or other design tools, organize foundations, reusable components and variants, screen flows and archived experiments. Export properly sized assets, communicate component states and responsive constraints, and keep the design rationale near the relevant screens. Verify current tool behavior when giving product-specific instructions.

## Interaction

Motion should clarify relationships, acknowledge input, show progression, or support the project's concept. Start with lightweight feedback and predictable transitions, then add richer motion only when it serves the experience. Provide user control. Avoid prolonged blocking animations, flashing, layout shifts, and hover-only information. Use reduced-motion settings to switch to simpler transitions.

When creating a clickable prototype, choose the scenario to validate, define entry and exit, use realistic content, connect key actions and their fallbacks, and record what is simulated. Never imply a mock interaction has a working backend.

## Handoff

Provide a practical component inventory, style tokens, responsive rules, navigation map, image specifications, interaction states, accessibility expectations, content model, and design QA checks. Prefer editable/open source formats where feasible; avoid adding unused design documentation.
