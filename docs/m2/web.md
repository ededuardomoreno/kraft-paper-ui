# M2 web pilot · 16 December 2026

[Open the demo](../../web/index.html) · [Source nodes](primitives.md) · [Design decisions](review.md)

Use the generated foundations stylesheet followed by [primitives.css](../../web/primitives.css). Native buttons, labeled text inputs and checkboxes own their semantics. The optional [primitives.js](../../web/primitives.js) helpers attach to existing elements. No framework or package install is required.

- Use type=button for independent actions, or one submit action per form. Supply a localized aria-label for data-icon and hide decorative SVG from assistive technology. Use requestSubmit for programmatic submissions. Direct form.submit bypasses event handlers.
- KraftPaper.action takes a button, persistent status container, asynchronous operation receiving an AbortSignal, pending/success/failure copy and optional synchronous validation. Cancel before superseding work. The host owns side effects and focus after removal. The example simulates saving without persistence.
- KraftPaper.validation takes the input, a uniquely identified error element and status container. Use report for immediate feedback or check for asynchronous value checks. Defer checks during text composition.
- KraftPaper.bindGroup takes an unnamed parent and named child inputs. Call sync after changing availability programmatically. Call destroy on each binding when unmounting.
- Use data-inset on joined gold actions. For dark surrounding surfaces, set --kp-focus-color to var(--kp-text-white) after checking contrast. The pilot only covers medium primary actions. The input uses a visible border to distinguish it from paper. The close glyph and check mark are provisional CSS or SVG artwork. Fonts depend on local availability.

## Verification

Serve the repository locally with `python3 -m http.server 48733 --bind 127.0.0.1` and open [the checks](http://127.0.0.1:48733/tests/web.html). The checks require same-origin access to the demo.

18 browser assertions passed in the in-app browser. They cover focus and validation, aggregate selection and form data, reset, pending cancellation, removal and focus recovery, missing icon name, duplicate activation and retry, stale responses and horizontal overflow at 320, 768 and 1280 CSS pixels with 100% and 200% root font sizes. A separate keyboard pass confirmed Space selects both eligible children from mixed and Enter on an empty reference exposes the error.

These checks provide partial coverage of the [acceptance plan](acceptance.md). Screen reader announcements, forced colors, full browser zoom, touch, IME, visual parity and cross-browser behavior still need review. The standalone Chrome runner did not start successfully.
