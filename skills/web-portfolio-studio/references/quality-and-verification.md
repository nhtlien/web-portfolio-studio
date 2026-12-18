# Quality, accessibility, SEO and verification

## Evidence-first audit

State the inspected artifact, scope, viewport(s) and available tools. Note strengths before defects. For each defect record location, observed behavior, expected behavior, consequence, severity (blocking, major, minor), actionable fix, and retest method. Prioritize task failures, accessibility, truthfulness, and security above decoration.

## Acceptance checklist

| Area | Verify |
| --- | --- |
| Visual | Hierarchy, content fit, readable size, alignment, consistent tokens, no clipping/overflow, correct visual captions |
| Responsive | Representative desktop, tablet and narrow mobile; short height and orientation if relevant; touch and navigation available |
| Function | Every visible CTA, menu, project, dialog, media link, form, filter, empty/error path, direct link, Back and reload |
| Content | Accurate copy, truthful roles/status/results, useful headings, no filler sections, real project evidence and working links |
| Accessibility | Keyboard-only workflow, visible focus, no trap, meaningful labels, heading order, error feedback, alt text, contrast, zoom and reduced-motion |
| Performance | Actual load and interaction evidence; correct image dimensions, avoid redundant heavy scripts, layout shifts and runaway animation loops |
| SEO | Meaningful title and description, language, accessible readable content, canonical URL where needed, valid internal navigation and semantic structure |
| Privacy/security | No secrets, private data, unapproved assets, hidden trackers, or unsafe HTML interpolation; clear data collection behavior |
| Handoff | Source is maintainable, run instructions work, dependencies and environment needs documented, limitations explicit |

Apply WCAG 2.2 AA as an accessibility target, not a claim of conformance without appropriate audit. As a basic contrast check, aim for at least 4.5:1 for normal text and 3:1 for large text and relevant non-text controls. Prefer comfortable touch targets; verify against the appropriate criteria and actual layout. Test text resizing and reflow, not just fixed-width screenshots. Accessible naming and keyboard interaction require manual checks as well as automation.

## Search visibility and performance

Write unique meaningful page titles and descriptions; use a clear heading hierarchy, crawlable links, descriptive alt text, and useful internal links. Add a sitemap, robots settings, canonical URL and accurate structured data only when appropriate for a real deployment. Never invent reviews, credentials, organization claims or rich-result eligibility. Make public pages readable without depending entirely on animation; for dynamic sites consider build-time or server-rendered content when discoverability matters.

When performance measurement tools are available, record the URL, device/profile, network conditions, date, and measured values. Consider loading, responsiveness and layout stability. Use lazy loading for appropriate below-fold images; avoid lazy loading an essential above-fold visual when that would harm loading. Do not publish a fake Lighthouse score or search ranking. Confirm current technical criteria in official documentation when making version-specific claims.

## User testing

Define a small number of realistic tasks and success conditions before testing. Example portfolio tasks: find a project in a named area, identify its status and author's role, inspect the artifact, return to its category, and find the contact or public source. If actual target users are available, obtain consent, observe rather than coach, and record anonymized outcomes. Do not substitute an invented sample size or feedback quote for testing.

For interaction testing, separate planned cases from executed cases. Automated tests should cover deterministic data and routing logic where practical. Browser testing should cover real behavior; otherwise mark it pending. Analytic tracking and A/B testing require appropriate consent/data handling and a defined question; report only observed outcomes.

## Useful authoritative references

Consult current official materials when making exact conformance, product behavior or tooling claims:
- W3C WAI, WCAG: https://www.w3.org/WAI/standards-guidelines/wcag/
- MDN Web Docs: https://developer.mozilla.org/
- Google Search Central: https://developers.google.com/search/docs
- web.dev performance guidance: https://web.dev/learn/performance/
- GitHub Docs: https://docs.github.com/

Do not present any checklist or automated validator as proof of full accessibility, security, performance or production readiness.
