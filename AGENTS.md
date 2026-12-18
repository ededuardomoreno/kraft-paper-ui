# Kraft Paper UI — project instructions

## Mission
Build an independent, reusable open-source design system for use across products. Open Courier is the first intended ecosystem. Keep shared foundations and component specifications independent of any product, framework or platform. Record supported integrations separately. Preserve the existing Kraft Paper visual identity. Institutional endorsement and redistribution rights must be verified before public claims or release.

## Source of truth
Figma: https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper
Visual specifications originate in Figma; implementation behavior and accessibility requirements are documented in code. Record Figma node IDs for every implemented component and token mapping.

## Current milestone: M3 internal examples and M2 acceptance
Read docs/m3.md for source coverage and open work. Rerun tests/catalog.html and tests/web.html over localhost. Examples are provisional. Keep brand assets out of distribution.
On 16 December Edu authorized the four-control pilot after the five recommendations. Start with docs/m2/web.md. Keep Figma read-only. Repeat browser checks after changes. Formal acceptance, broader variants and release remain open.
On 2026-12-16 Edu continued from the internal M1 baseline review into M2 specifications. Start with docs/m2/primitives.md and docs/m2/acceptance.md. Run node docs/m2/check.mjs to check references against private evidence. Run node --test docs/m2/behavior.test.mjs for the specification examples. See docs/m2/acceptance.md for remaining UI coverage. Keep behavior proposals separate from verified visual records. The M1 multiline, mobile sizing and foreground proposals remain open. No component implementation, package choice or release was approved in this transition.

M0 discovery signed off for internal work on 2026-12-15 with deferrals in docs/m0-review.md. Follow Architecture A. Keep Figma read-only and distribution on hold. Use docs/foundations.md and README.md for the local build and verification. Do not select a license, publish assets or extend the pilot to deferred expiry behavior without approval.

## Engineering principles
- Preserve original visual appearance; document and approve deviations.
- Distinguish primitive tokens, semantic tokens, and component-specific values; retain aliases and units.
- Prefer accessible native semantics, keyboard operability, visible focus, reduced-motion support and testable interactions.
- Target WCAG 2.2 AA for web, subject to validation; never claim compliance without evidence.
- Keep public APIs small, versioned, documented and tested.
- Do not infer missing states or token values; label proposals separately from verified source facts.
- Record architectural decisions, third-party dependencies and asset provenance.
- Do not publish institutional marks, fonts, illustrations or other assets until rights are confirmed.

## Workflow
1. Inventory Figma pages, styles, variables, components, variants and asset provenance.
2. Produce traceable specifications and a gap register.
3. Establish platform requirements using Open Courier product designs and repositories.
4. Present architectural alternatives and obtain approval.
5. Implement tokens, primitives, components, documentation and tests incrementally.
6. Validate design parity, accessibility and distribution before release.

## Session continuity
Edu retains product and design authority. Start with docs/roadmap.md, docs/audit.md and docs/decisions/. Update progress, evidence date, blockers and next checks at handoff. Record decisions with alternatives, owner, approval date and consequences. A proposal is pending until Edu explicitly approves it.
Keep docs/evidence local and out of public releases pending rights review. Store IDs and observations, never credentials. Preserve raw names and distinguish design dimensions from runtime units. Recheck source drift before implementation.
