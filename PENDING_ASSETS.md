# Image assets: supplied vs pending

Images that are still pending are **never** filled with stock photos, AI images or invented project photographs.

- **Empty slots** show a plain, dashed frame marked **"Original image pending"** with the name of what belongs there.
- **Case-study images not yet supplied as originals** still show the crop from the designer's own A3 sheet. In `src/content/caseStudies.ts` they are flagged with `sheetCrop(...)` / `pendingOriginal: true`.

Update this file whenever an image arrives.

---

## 1. Encanto imagery: collage and portraits complete

Add each file to `public/images/encanto/` and set the slot's `image` in `src/content/encanto.ts`, for example:
`image: { src: "/images/encanto/abuela.jpg", alt: "Abuela Alma Madrigal", width: 800, height: 1000 }`.
Each portrait must go on the matching character.

### Homepage collage: *A house full of stories* (`encantoIntro.stills`): complete
| Frame | Status |
|---|---|
| The Madrigal Casita, exterior | ✅ Supplied: `public/images/encanto/casita-exterior.jpg` |
| The family's doors | ✅ Supplied: `arched-door.jpg` (note: carries an "HSD BACKDROPS" watermark) |
| The courtyard & greenery | ✅ Supplied: `courtyard.jpg` |
| The living house & moving tiles | ✅ Supplied: `tiled-courtyard.jpg` |
| The family together | Frame removed (no photo supplied) |
| Rebuilding Casita | Frame removed (no photo supplied) |

### Character portraits (`characters[].portrait`): complete
| Slot | Status |
|---|---|
| Portrait: Abuela Alma | ✅ `abuela.jpg` (note: the file has a "STANDINGSTILLS.COM" banner along the bottom, cropped out of view by the frame) |
| Portrait: Bruno | ✅ `bruno.jpg` |
| Portrait: Luisa | ✅ `luisa.jpg` (small: 159 × 317 px) |
| Portrait: Isabela | ✅ `isabela.jpg` |
| Portrait: Dolores | ✅ `dolores.jpg` |
| Portrait: Julieta | ✅ `julieta.jpg` |

### `/concept`: *Five character-inspired spaces* (`characterSpaces[].render`): complete
One rendered SketchUp image per space. The old film-still, reference and portrait frames were removed; a space without a render is shown as text only.
| Space | Render |
|---|---|
| The Highlands | ✅ `public/images/spaces/highlands.jpg` |
| The Nest | ✅ `public/images/spaces/nest.jpg` |
| The Hearth | ✅ `public/images/spaces/hearth.jpg` |
| Blooming Valley | ✅ `public/images/spaces/valley.jpg` |
| The Dune | ✅ `public/images/spaces/dune.jpg` |

---|---|
| Film still: the mountains around the Madrigal home | Pending |
| Reference: Colombian mountain landscape | Pending |
| Film still: Abuela with the family | Pending |
| Film still: Julieta cooking in the kitchen | Pending |
| Film still: Isabela's flowers | Pending |
| Reference: sand & tactile textures | Pending |

---

## 2. Case studies

To replace an image, overwrite the file at the same path with the original. Then, in `caseStudies.ts`:
- update its `width`/`height`;
- change `sheetCrop(` back to `img(`.

### Literature Study 1: Maggie's Manchester (`public/images/case-studies/maggies/`)
| File | Status |
|---|---|
| context-map.jpg, ground-floor-plan.jpg, south-elevation.jpg, west-elevation.jpg | ✅ Original supplied |
| interior-5-1.jpg … interior-5-4.jpg | ✅ Original supplied |
| sketch-4-1.jpg … sketch-4-4.jpg | ✅ Original supplied |
| a3-sheet.jpg | ✅ Designer's sheet |
| aerial-rendering.jpg (cover, Fig. 7) | ⏳ Pending: showing the sheet crop |
| hero-glasshouse-a.jpg | ⏳ Pending: showing the sheet crop |
| hero-glasshouse-b.jpg | ⏳ Pending: showing the sheet crop |
| garden-path.jpg | ⏳ Pending: showing the sheet crop |
| typology-chart.jpg (Fig. 6) | ⏳ Pending: showing the sheet crop |

### Literature Study 2: Compos Mentis (`public/images/case-studies/compos-mentis/`)
| File | Status |
|---|---|
| bubble-ground.jpg, courtyard.jpg, ground-floor-plan.jpg, first-floor-plan.jpg | ✅ Original supplied |
| interior-8-1.jpg … interior-8-4.jpg | ✅ Original supplied |
| a3-sheet.jpg | ✅ Designer's sheet |
| rendering.jpg (cover, Fig. 1) | ⏳ Pending: showing the sheet crop |
| site-map.jpg (Fig. 4) | ⏳ Pending: showing the sheet crop |
| bubble-first.jpg (Fig. 3.2) | ⏳ Pending: showing the sheet crop |
| typology-chart.jpg | ⏳ Pending: showing the sheet crop |
| materials.jpg (Fig. 5.1–5.5) | ⏳ Pending: showing the sheet crop |
| axonometric.jpg (Fig. 6) | ⏳ Pending: showing the sheet crop |
| section-1.jpg (Fig. 7.1) | ⏳ Pending: showing the sheet crop |
| section-2.jpg (Fig. 7.2) | ⏳ Pending: showing the sheet crop |
| sketch-7-3.jpg (Fig. 7.3) | ⏳ Pending: showing the sheet crop |

### Live Case Study: Amaha Mental Health Hospital (`public/images/case-studies/amaha/`): complete
All five supplied photographs are placed; frames with no photograph were removed rather than left empty.
| Frame | Photograph |
|---|---|
| Cover (hero + large documentation tile) | ✅ `corridor.jpg` |
| Fig. 01, Project introduction | ✅ `reception.jpg` |
| Fig. 02, Site & context | ✅ `shared-room.jpg` |
| Fig. 03, Therapeutic environment (arch) | ✅ `sitting-room.jpg` (note: carries a faint watermark) |
| Documentation grid | ✅ `consultation-room.jpg` (plus the four above) |
| Site-visit sketches: spatial planning, circulation | Frames removed (no sketches supplied) |

**Totals:** 22 supplied (20 originals + 2 A3 sheets) · 14 case-study originals pending · Amaha complete (5 photos, 2 sketch frames removed) · Encanto collage + 6 portraits complete · 5 space renders complete (`/concept`).
