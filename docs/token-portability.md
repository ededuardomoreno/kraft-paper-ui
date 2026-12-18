# Foundation portability review · 15 December 2026

**Recommendation for the approved web-first pilot** — retain Figma as the visual authority. Use a portable JSON representation for handoff and keep platform conversions at the edges. This experiment evaluates the [Design Tokens Format 2025.10](https://www.designtokens.org/tr/2025.10/format/) against the existing Figma-specific records. No package or build tool has been selected.

## Results

|Check|Result|
|---|---|
|Local export vs earlier integration snapshot|All 215 IDs, names, types, values, collections and modes agree. Both sources date from 15 December. This does not check subsequent edits.|
|JSON round trip|121 sRGB literals retain full precision and alpha. All 83 references preserve their immediate targets. All 11 radii remain numbers.|
|Independent JavaScript reader|204 CSS expressions and 204 native RGBA arrays matched source data in memory. CSS references retained all 83 aliases. No browser or native runtime was used.|
|Invalid inputs|Missing targets, cycles, incompatible alias types, output name collisions and out-of-range channels were rejected.|
|Radius fields|1,878 direct bindings on 526 nodes. All 1,158 explicit fields match. The other 720 reference zero and omit the stored corner field. Absence remains distinct from an explicit zero.|

## Why this approach

The [original records](evidence/variables.json) preserve Figma metadata but require positional decoding. The [portable fixture](evidence/portable.tokens.json) groups values by path and keeps metadata in a local extension. For example, text/white references color/white/100. Its ID is VariableID:2003:21499. A reader can resolve the reference without knowing the Figma ID. A tool that drops extensions would lose traceability. Require an extension-preservation check before adopting a transformer. This is a tested subset, without independent schema certification.

The trial translates slash-delimited names into nested groups and generates temporary CSS names with a kp prefix. It assumes sRGB for the recorded channels. It handles one mode per collection. Re-evaluate if additional modes appear. Scopes and publishing metadata come from the integration snapshot and are preserved during round trip.

## Pilot boundary

Compare a one-to-one mapping of design radius values to CSS pixels against reference sizes and zoom behavior before accepting it. Evaluate native logical units independently. The experiment deliberately emits no runtime radius declarations. [Radius evidence](evidence/radius-bindings.json) lists node, variable ID, field, expected and stored values across the snapshot including internal nodes. Legacy IDs in the deleted collection remain separate.

Keep the 215 definitions faithful to the source. Record approved foreground departures by variant and instance path. Any future approved semantic additions require a separate decision. No color substitutions are embedded in this fixture.

## Repeat locally

From the project root with the pinned Kraft Paper.fig in Downloads, run python3 -B docs/discovery/portability.py using Python 3.14 and then node docs/discovery/verify-portability.mjs. Both checks use standard libraries. The files under docs/evidence are for internal review only.
