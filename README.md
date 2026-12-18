# Kraft Paper UI

[Implementation guide](web/guide.html) · [Component catalog](web/catalog.html) · [Coverage and gaps](docs/m3.md)

Internal pilot · M3 web examples · 16 December 2026

Open [index.html](web/index.html) for the interactive demo. See [web pilot notes](docs/m2/web.md) for setup and verification.

Open [preview.html](foundations/preview.html) locally to inspect colors, typography and radii. The file works offline. It uses fonts available on the viewing device. [Foundation notes](docs/foundations.md) cover assumptions and traceability.

## Local build

Use Node.js 22 as tested. No package install or runtime framework is required. Run from the repository root with the private discovery evidence present.

```sh
node scripts/foundations.mjs
node scripts/foundations.mjs --check
node --test tests/foundations.test.mjs docs/m2/behavior.test.mjs
node docs/m2/check.mjs
```

The build reads local snapshots under docs/evidence. That directory is excluded from version control pending rights review. A clean checkout without those inputs can open the generated files but cannot rebuild them.

See [browser review](docs/foundations.md#browser-review) to rerun the five viewport checks and interpret font availability.

## Project records

- [M2 review](docs/m2/review.md) · [M2 contracts](docs/m2/primitives.md) and [acceptance plan](docs/m2/acceptance.md) · [Focus and icon contrast](docs/m2/visual.md)
- [M1 baseline review](docs/m1-review.md)
- [Status](docs/roadmap.md)
- [Architecture](docs/decisions/0001-platforms.md)
- [Audit](docs/audit.md)
- [Provenance](docs/provenance.md)

Figma remains the visual authority. No public distribution, license or institutional endorsement has been approved.
