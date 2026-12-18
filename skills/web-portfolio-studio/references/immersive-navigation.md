# Immersive and cinematic navigation

Use this module only when a distinctive interactive journey supports the user's concept. Keep required information reachable through ordinary navigation even if custom motion fails. The visual environment can be an original miniature world, spatial track, gallery, or other metaphor; do not hard-code a particular theme or personal data.

## Interaction model

Define categories as discrete ordered destinations. Keep a single source of truth for active destination, requested destination and transition state. The navigation, progress indicator, visible category heading, project list, and URL must agree. Each category can show multiple independent child projects.

Prefer native scrolling when it meets the experience. If the explicit brief requires exactly one deliberate scroll gesture per destination:

1. Treat a wheel or trackpad gesture as a burst of events, not one event per mouse tick. Normalize delta modes and ignore tiny jitter/horizontal gestures.
2. On the first qualifying directional gesture, set the target to current index plus or minus one, clamp to bounds, and enter a transition state. Do not keep changing target on every wheel event.
3. Gate repeated events while transitioning, and wait for the wheel input burst to become quiet before rearming. Use a time-based quiet interval tested against real devices, not an arbitrary number of remaining events.
4. Animate once to the target, with an explicit finish or cancellation path. Clear locks on interruption, visibility change and resize; let users recover using direct controls.
5. Keep edge behavior predictable. Allow normal document scrolling outside the custom scene; do not intercept wheel or touch input in detailed content, dialogs, embedded views, or form controls. Never globally hijack scroll.
6. Support next/previous buttons, category links, keyboard controls, responsive touch gestures where appropriate, and a native scroll or list fallback. Do not rely on wheel gestures alone.
7. For reduced motion, switch directly to the new destination without the cinematic flight. Ensure all links and content remain usable.

Avoid coupling content changes to noisy frame-by-frame position. Update focus or status only at meaningful destination changes; avoid repeatedly announcing intermediate positions. Preserve access to controls and use disabled state only when interaction truly cannot be honored.

## Scene and project transitions

A scene transition can combine transform, opacity, parallax, camera-like motion, and a consistent character or object only when useful. Use coherent timing, not decorative randomness. Favor transform and opacity, limit per-frame layout reads, stop animation frames when settled, avoid expensive effects on low-power devices, and cap large image sizes.

For scene-to-detail navigation, use a real URL or history state; shareable deep links should open the correct project directly, including after reload. Store the originating category and exact focus target before entering. On Back/Close, restore the navigation state, scroll position and focus. If a modal model is used, constrain focus appropriately, make background content inert while open, provide Escape and accessible close, and restore focus to the actual launcher. If a page model is used, follow normal document navigation and heading focus conventions.

## Acceptance checks

Test deliberately with mouse wheel, trackpad bursts, touch, keyboard, direct navigation, reduced motion, resize, first/last item, rapid direction reversal, and actions during transition. Verify that:
- one deliberate gesture advances one destination, not several; repeated events do not require multiple separate gestures to move once;
- a normal second gesture can advance after transition;
- all projects are reachable without special gestures;
- mobile content, actions and focus remain visible on short screens;
- refresh, deep links, browser Back, closing details and returning to the exact origin work;
- a failed image, disabled JavaScript, or unavailable animation does not hide essential content.

Record which input devices and browsers were actually tested. Do not claim smooth behavior on hardware that was not exercised.
