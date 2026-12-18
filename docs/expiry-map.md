# Expiring buttons · Source map

15 December 2026 · Offline snapshot · Proposed behavior pending review

Each row groups four variants in button set 187:2588. All four currently reference the same internal destination. The hover column is a visual reference for enabled pointer hover only. The original spelling expring_success is preserved.

|Type|Size|Default|Hover|Focus|Disabled|Current target|Trigger|
|---|---|---|---|---|---|---|---|
|expiring_danger|lg|[74:6306](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6306)|[74:6752](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6752)|[74:6928](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6928)|[74:7104](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7104)|74:6302|ON_HOVER|
|expiring_danger|md|[74:6322](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6322)|[74:6772](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6772)|[74:6948](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6948)|[74:7124](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7124)|74:6318|ON_HOVER|
|expiring_danger|sm|[74:6338](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6338)|[74:6792](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6792)|[74:6968](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6968)|[74:7144](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7144)|74:6334|ON_HOVER|
|expiring_danger|xs|[74:6354](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6354)|[74:6812](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6812)|[74:6988](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6988)|[74:7164](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7164)|74:6350|ON_PRESS|
|expring_success|lg|[74:7544](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7544)|[74:7564](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7564)|[74:7584](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7584)|[74:7604](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7604)|74:6302|ON_HOVER|
|expring_success|md|[74:7624](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7624)|[74:7644](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7644)|[74:7664](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7664)|[74:7684](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7684)|74:6318|ON_HOVER|
|expring_success|sm|[74:7704](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7704)|[74:7724](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7724)|[74:7744](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7744)|[74:7764](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7764)|74:6334|ON_HOVER|
|expring_success|xs|[74:7784](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7784)|[74:7804](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7804)|[74:7824](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7824)|[74:7844](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7844)|74:6350|ON_PRESS|

[Per-node evidence](evidence/expiry.json) · [Interaction specification](interactions.md)

Reproduce with python3 -B docs/discovery/interactions.py from the repository root. Checks compare source IDs and variant axes in the pinned export. No prototype was executed.
