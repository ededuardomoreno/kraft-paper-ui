# M1 · Native foundation measurements

15 December 2026 · Internal macOS experiment for [ADR 0001](decisions/0001-platforms.md). The Swift script uses Core Graphics and Core Text as local measuring tools. Platform and package choices remain open.

## Decision for review

Keep the Figma values intact. For multiline Fraunces, test a minimum line height equal to the greater of the declared height and the selected font's ascent plus descent. Restrict this experiment to text that wraps. Do not enlarge the shared scale without design review. The additional height can change the number of lines that fit on screen.

![Two identical pairs of lines at 96 and 108.50 points. Pink highlights three glyph intersections in the first pair.](evidence/native-leading.svg)

In the illustrated Display 2 Bold case (3:906), 88-point text uses a 96-point baseline interval. The experimental interval adds about 12.50 points per additional line. The glyph paths and line breaks stay the same. Colors distinguish the lines for inspection.

## What was measured

- Core Graphics resolved 204 sRGB colors, including 83 aliases, and preserved alpha. Independent comparison with the pinned source passed. This checks the channel values before display color management.
- All 11 numeric radius values matched the export. Rounded paths were checked on a 256-point square, including containment probes on either side of each nonzero circular corner. This leaves [Figma smoothing](render-review.md) separate.
- All 96 styles matched the source arithmetic at 100%, 125% and 200%. The diagnostic assumes one logical point per design unit at baseline. Scale factors were supplied directly and do not simulate a specific OS accessibility setting.
- Only the 48 Fraunces styles were shaped. The three local static files matched the recorded digests. The script checks every text run's PostScript name. No fonts are installed or bundled by the test.
- The 48 Abc specimens at baseline differed in raw width by up to 2.154 points. Subtracting a final signed tracking interval reduced the maximum difference to 0.074 points. The modeled baselines differed by less than 0.001 points. This diagnostic adjustment does not change layout.
- Doubling both width and text size preserved line counts across all 48 styles and both phrases. Widths exclude trailing whitespace.

## Multiline results

The native typesetter wrapped two strings at widths of 280 and 560 points at all three scales. Each test used centered font metrics and a fixed interval between baselines. One sample used accented pickup copy. The other repeated accented uppercase vowels and lowercase descenders to expose collisions.

|Sample|Layouts|Lines|Lines extending outside the modeled box|Layouts with intersecting glyph paths|With experimental minimum|
|---|---:|---:|---:|---:|---:|
|Pickup copy|288|1,695|505|0|0|
|Stress string|288|1,725|560|32|0|

Twelve large styles extended beyond a modeled line boundary. Clipping to that boundary could remove ink. Overlapping vertical bounds alone do not prove glyph contact. Of 52 stress layouts with overlapping vertical ranges, 32 contained actual path intersections across 128 adjacent line pairs.

|Affected styles|Declared interval|Experimental interval at baseline|
|---|---:|---:|
|Display 3 Bold · 3:903|120|128.23|
|Display 2 Medium through Bold · 3:904–906|96|108.50|
|Heading 6 Medium through Bold · 3:910–912|72|78.91|

These are sample-specific findings. The experimental minimum would also expand other styles, including Heading 5 from 64 to 64.12. The test only rechecks intersection candidates when spacing increases. It does not establish universal safety for other text, scripts, fonts or rendering engines.

## Scope and reproduction

The local iOS simulator service did not accept a connection. Actual iOS, Android, Open Courier Mobile, platform-managed scaling, primary font rendering and variable axes remain unverified. Manrope and Roboto Flex were excluded from shaping. The separate [Title 2 clipping result](render-review.md) uses saved Figma glyphs.

Run from the project root on macOS with the reviewed Fraunces files, developer tools, Python 3.14, pinned export and private evidence. The [native script](discovery/native.swift) generates [native.json](evidence/native.json) and [native-leading.svg](evidence/native-leading.svg). The [independent check](discovery/check_native.py) compares them with source records and guards the observed collision set. Review changes after OS or font updates.

```sh
swift -module-cache-path /tmp/kp-module-cache docs/discovery/native.swift
python3 -B docs/discovery/check_native.py
node scripts/foundations.mjs --check
node --test tests/foundations.test.mjs
```
