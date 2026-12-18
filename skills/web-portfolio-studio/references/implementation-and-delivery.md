# Front-end implementation and delivery

## Choose the simplest appropriate stack

Use semantic HTML, CSS and JavaScript for a lightweight portfolio or static prototype when appropriate. For a larger app, use an existing framework and routing/data conventions rather than introducing needless dependencies. If editing a real project, inspect code, scripts, lockfiles, conventions, assets, environment configuration and deployment target. Preserve existing behavior and do not overwrite unrelated user work.

Design an explicit data model. For a portfolio: categories, project IDs, slugs, case sections, media, visibility, evidence, and links. Keep content and presentation independent. Reuse section rendering and let project type select the sections. Provide real routes or hash navigation with reload/Back handling. Use stable IDs and meaningful headings.

## Build quality

- Use semantic landmarks and headings, native links/buttons, labels, accessible names, visible focus, useful errors, and data-driven components.
- Establish CSS custom properties or design tokens for typography, color, spacing, radius and elevation. Use fluid flex/grid layouts and media queries; avoid large fixed widths, positional hacks, and unbounded text.
- Manage interaction state explicitly; handle async loading, disabled controls, failures, retries, and teardown. Use safe event delegation or lifecycle cleanup. Avoid fragile timing-only logic and excessive re-rendering.
- Prefer appropriate image formats and dimensions, responsive source sets where useful, lazy-loading below the fold, and explicit dimensions/aspect ratios to reduce layout movement. Avoid embedding huge assets into a deployable page unless a self-contained deliverable is specifically required.
- Use existing secure integrations only when authorized. Never expose credentials in client-side code; keep server-side secrets server-side. Validate inputs, safely render untrusted text, avoid unsafe HTML injection, and avoid adding unneeded tracking.
- Contact and signup forms must have clear labels, helpful validation, and real success/error behavior. A mock may explain that it is simulated; do not pretend it sent a message.
- For internationalization, maintain language metadata, localizable messages, date/number formatting, and content expansion. Preserve proper names and verified facts; test longer translations.

## Content contracts and source protection

Use the portfolio manifest example and validator when the work benefits from structured case data. For other site types choose the data format that fits. Do not hard-code private client material in public source; remove secrets and personal identifiers from examples, logs, screenshots, build files and generated bundles. Ensure rights to use assets and do not copy someone else's proprietary interface.

## Delivery sequence

1. Document local run/build/test instructions and dependencies when applicable.
2. Check syntax, compilation, linting or type checks, and automated tests appropriate to the stack.
3. Open and inspect the actual rendered site. Exercise all primary tasks and edge cases including mobile, reduced motion and keyboard behavior. Fix issues and retest.
4. Check public assets, project links, forms, metadata, sharing, and accessibility. Confirm no sensitive source is included.
5. Choose the authorized deployment destination; verify preview status and URL, repository branch, environment variables, paths/base URL, and service configuration. Publish only when requested, not by default.
6. Verify published or final artifact directly. Report actual tests and any unverified features, with clear instructions for next steps.

Do not claim a site's live availability, compliance, SEO ranking, conversion lift, or performance without the corresponding evidence.
