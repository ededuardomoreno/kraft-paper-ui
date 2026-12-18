# Button prototype review · 15 December 2026

Of 136 recorded variant-root actions, 32 point to symbols on the internal canvas (0:2). The target IDs exist, but their presence does not verify that the prototype switches to a current local variant. Eight of the sources are marked disabled. Their six hover and two press transitions all point to targets named for danger hover, including four success sources. No submitted action or runtime defect is established.

**Recommendation** Preserve disabled styling during pointer and press events. Verify these transitions in a Figma prototype before changing links. Confirm the intended expiry states with Edu. Do not automatically redirect success variants to danger.

|Source|Variant|Trigger|Target|Target name|
|---|---|---|---|---|
|[74:7104](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7104)|size=lg, type=expiring_danger, state=disabled|ON_HOVER|74:6302|button/lg/expiring_danger/hover|
|[74:7124](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7124)|size=md, type=expiring_danger, state=disabled|ON_HOVER|74:6318|button/md/expiring_danger/hover|
|[74:7144](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7144)|size=sm, type=expiring_danger, state=disabled|ON_HOVER|74:6334|button/sm/expiring_danger/hover|
|[74:7164](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7164)|size=xs, type=expiring_danger, state=disabled|ON_PRESS|74:6350|button/xs/expiring_danger/hover|
|[74:7604](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7604)|size=lg, type=expring_success, state=disabled|ON_HOVER|74:6302|button/lg/expiring_danger/hover|
|[74:7684](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7684)|size=md, type=expring_success, state=disabled|ON_HOVER|74:6318|button/md/expiring_danger/hover|
|[74:7764](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7764)|size=sm, type=expring_success, state=disabled|ON_HOVER|74:6334|button/sm/expiring_danger/hover|
|[74:7844](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7844)|size=xs, type=expring_success, state=disabled|ON_PRESS|74:6350|button/xs/expiring_danger/hover|
|[74:6306](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6306)|size=lg, type=expiring_danger, state=default|ON_HOVER|74:6302|button/lg/expiring_danger/hover|
|[74:6322](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6322)|size=md, type=expiring_danger, state=default|ON_HOVER|74:6318|button/md/expiring_danger/hover|
|[74:6338](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6338)|size=sm, type=expiring_danger, state=default|ON_HOVER|74:6334|button/sm/expiring_danger/hover|
|[74:6354](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6354)|size=xs, type=expiring_danger, state=default|ON_PRESS|74:6350|button/xs/expiring_danger/hover|
|[74:6752](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6752)|size=lg, type=expiring_danger, state=hover|ON_HOVER|74:6302|button/lg/expiring_danger/hover|
|[74:6772](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6772)|size=md, type=expiring_danger, state=hover|ON_HOVER|74:6318|button/md/expiring_danger/hover|
|[74:6792](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6792)|size=sm, type=expiring_danger, state=hover|ON_HOVER|74:6334|button/sm/expiring_danger/hover|
|[74:6812](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6812)|size=xs, type=expiring_danger, state=hover|ON_PRESS|74:6350|button/xs/expiring_danger/hover|
|[74:6928](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6928)|size=lg, type=expiring_danger, state=focus|ON_HOVER|74:6302|button/lg/expiring_danger/hover|
|[74:6948](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6948)|size=md, type=expiring_danger, state=focus|ON_HOVER|74:6318|button/md/expiring_danger/hover|
|[74:6968](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6968)|size=sm, type=expiring_danger, state=focus|ON_HOVER|74:6334|button/sm/expiring_danger/hover|
|[74:6988](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-6988)|size=xs, type=expiring_danger, state=focus|ON_PRESS|74:6350|button/xs/expiring_danger/hover|
|[74:7544](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7544)|size=lg, type=expring_success, state=default|ON_HOVER|74:6302|button/lg/expiring_danger/hover|
|[74:7564](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7564)|size=lg, type=expring_success, state=hover|ON_HOVER|74:6302|button/lg/expiring_danger/hover|
|[74:7584](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7584)|size=lg, type=expring_success, state=focus|ON_HOVER|74:6302|button/lg/expiring_danger/hover|
|[74:7624](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7624)|size=md, type=expring_success, state=default|ON_HOVER|74:6318|button/md/expiring_danger/hover|
|[74:7644](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7644)|size=md, type=expring_success, state=hover|ON_HOVER|74:6318|button/md/expiring_danger/hover|
|[74:7664](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7664)|size=md, type=expring_success, state=focus|ON_HOVER|74:6318|button/md/expiring_danger/hover|
|[74:7704](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7704)|size=sm, type=expring_success, state=default|ON_HOVER|74:6334|button/sm/expiring_danger/hover|
|[74:7724](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7724)|size=sm, type=expring_success, state=hover|ON_HOVER|74:6334|button/sm/expiring_danger/hover|
|[74:7744](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7744)|size=sm, type=expring_success, state=focus|ON_HOVER|74:6334|button/sm/expiring_danger/hover|
|[74:7784](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7784)|size=xs, type=expring_success, state=default|ON_PRESS|74:6350|button/xs/expiring_danger/hover|
|[74:7804](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7804)|size=xs, type=expring_success, state=hover|ON_PRESS|74:6350|button/xs/expiring_danger/hover|
|[74:7824](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id=74-7824)|size=xs, type=expring_success, state=focus|ON_PRESS|74:6350|button/xs/expiring_danger/hover|
