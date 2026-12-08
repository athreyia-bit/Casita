# CASITA — Digital Portfolio

The website for **CASITA**, a psychology-based family retreat and workshop centre. It's an interior design thesis whose concept draws on the Casita in Disney's *Encanto*. The site is an interactive Colombian architectural storybook in four chapters:

| Chapter | Route | Contains |
|---|---|---|
| I · The Foundation | `/` | the story behind CASITA (the problem), research journal (incl. user analysis), The Inspiration (Encanto + the Family Madrigal clip) |
| II · The Discovery | `/case-studies` | literature + live case studies |
| III · The Soul of Casita | `/concept` | concept evolution, five character-inspired spaces, design narrative, moodboard, colour palette, material board, furniture & lighting |
| IV · The Blueprint | `/planning` | zoning, bubble diagrams, adjacency and floor plans |

Chapter names, numerals and subtitles live in `nav` in `src/content/site.ts`.

**Chapter V (Step Inside, `/renders`) has been removed for now**, along with the homepage *Enter CASITA* section and its 3D-model placeholder, because the 3D model is not being added yet. The render components (`src/components/renders/`, `src/content/renders.ts`) and the lighting library (`src/components/lighting/`, `src/content/lighting.ts`) are kept in the repo, unused, so the chapter can come back: restore `src/app/renders/` from git history and add the nav item back.

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide**.

---

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (every page is prerendered as static)
npm start            # serve the production build
```

---

## Live site & deployment

- **Live site:** https://casita-tan-nine.vercel.app
- **Code:** https://github.com/athreyia-bit/Casita
- **Hosting:** Vercel (Hobby), project `casita`, connected to the GitHub repo. It uses the Next.js preset, the repo root, and no environment variables.

Deployments run automatically:

- Every push to `main` builds and replaces the live site, usually within a minute.
- Pushes to any other branch, and pull requests, get their own preview URL. Vercel posts it on the commit or pull request in GitHub.

To publish a change:

```bash
npm run build        # check it builds before pushing
git add -A
git commit -m "Describe the change"
git push             # goes live on Vercel automatically
```

To try something without touching the live site, push it to a branch (`git switch -c my-idea`, then `git push -u origin my-idea`) and open the preview link.

---

## Where everything lives

```
src/
  content/            ← ALL text, images and data. Edit these, not the layouts.
    site.ts           project + student details (name, SRN, semester, subject) + navigation
    media.ts          every image, by role (swap placeholders for real files here)
    home.ts           hero, problem, solution, philosophy, research, users, insights
    encanto.ts        The Inspiration: Encanto story, six characters, film-still slots
    caseStudies.ts    Literature Study 1 (Maggie's Manchester), Literature Study 2 (Compos Mentis), Live Case Study (Amaha)
    concept.ts        concept evolution, five spaces, In Encanto/In Casita table, design narrative, moodboard, palette (+ per-space use), material samples, furniture & lighting
    planning.ts       diagram groups, adjacency matrix data, plan sets
    renders.ts        renders, model ↔ render comparison, model views
    types.ts          shapes of the content above
  app/                one folder per page (route)
  components/
    gallery/          Lightbox, Figure (image + reveal + caption), Filmstrip
    layout/           Header, Footer, Loader, Logo, Providers
    illustration/     the storybook artwork (see below)
    sound/            optional ambient sound + its toggle
    sections/         PageHero, NextChapter, Marquee, CasitaDrawing
    home/ case-studies/ concept/ planning/ renders/   page-specific pieces
    ui/               SmartImage, SectionHeading, Rich (placeholder text)
public/
  diagrams/           zoning, bubble and adjacency drawings (JPG, the student's own); plan/section placeholders (SVG)
  textures/           contour-line background
scripts/
  generate-placeholders.mjs   regenerates the placeholder drawings
```

---

## Replacing placeholder content

### Text
Any text in `[square brackets]` shows on the site as **placeholder copy**: italic and burgundy with a dotted underline, so the gaps are easy to spot. Replace the bracketed text in `src/content/*.ts` and the styling goes away by itself.

Search the project for `[` inside `src/content` to find every remaining gap.

### Images
1. Put your files in `public/images/`, for example `public/images/renders/lounge.jpg`.
2. In `src/content/media.ts`, change the entry for that role to a local file:
   ```ts
   livingWarm: local("/images/renders/lounge.jpg", "Family lounge, evening light"),
   ```
   Or set the image directly in a content file, e.g. in `renders.ts`:
   ```ts
   { src: "/images/renders/lounge.jpg", alt: "Family lounge", title: "Family lounge", category: "Interior", emphasis: "hero" }
   ```
3. If a path is wrong, the site shows a labelled "Image missing" plate with the path, so it's obvious what needs fixing.

Every temporary photo is from Unsplash and marked `placeholder: true`. Once all of them are replaced, you can delete the `images.remotePatterns` entry in `next.config.ts`.

### Drawings (zoning, adjacency, plans)
The *Zoning, bubbles, adjacency and plans* viewer (section 4.1 on `/planning`) has four tabs: Functional Zoning, Bubble Diagram (ground and first floor shown together), Adjacency Matrix and Plans. They use the student's own drawings in `public/diagrams/` (`functional-zoning.jpg`, `bubble-ground-floor.jpg`, `bubble-first-floor.jpg`, `adjacency-matrix.jpg`, `plan-ground-floor.jpg`, `plan-first-floor.jpg`), listed in `diagramGroups` in `planning.ts` with their pixel sizes so each frame keeps the drawing's proportions. The Adjacency Matrix tab shows the interactive matrix (below) instead of the image. A group with `layout: "compare"` shows all its drawings stacked and labelled with their captions instead of one sheet at a time. The Plans tab uses `layout: "floors"`: one plan at a time, labelled, with a Ground Floor Plan / First Floor Plan selector (the labels are the drawings' captions). The plan images are the designer's originals, unedited. To swap in a sharper scan, overwrite the file and update its width and height.

Export your drawings as PNG, JPG or SVG. Either overwrite the files in `public/diagrams/` with the same names, or point the entries in `planning.ts` at your new files. Drawings are shown with `object-contain`, so nothing gets cropped. In the lightbox they can be zoomed (+/−, double-click, drag to pan).

### Adjacency matrix
The *Adjacency Matrix* tab is an interactive copy of the student's matrix sheet (`public/diagrams/adjacency-matrix.jpg`), which stays the source of truth and opens full size from **View original sheet**. Its data is `adjacencyMatrix` in `src/content/planning.ts`. The data was read from the sheet cell by cell: 18 spaces (A–J ground floor, K–R first floor) and 57 non-neutral pairs (17 essential, 36 desirable, 4 keep apart), plus the legend, design notes and planning note word for word.

- `rooms` lists the spaces in the sheet's row and column order.
- `relations` lists every non-neutral pair, keyed by the two letters in sheet order (`"AB": "essential"`). Values are `essential`, `desirable` or `apart`. Any pair not listed is neutral.
- If the sheet changes, update the image and these entries together.

Visitors can hover over or tap a cell to read a relationship, hover a room to trace its row and column, or select a room (its name, its letter or its space-key entry) to see its floor and every essential, desirable and keep-apart relationship. The component is `src/components/planning/AdjacencyMatrix.tsx`, passed to the diagram viewer through its `panels` prop.

### Concept development (3.1 on `/concept`)
*From a story about a house to a house that holds stories.* All its text is in `src/content/concept.ts`:

- `conceptEvolution` holds the designer's seven paragraphs. `evolutionSteps` holds the seven steps of the evolution graphic (Fig. 3.1), grouped into three phases: the question, the film's emotional narrative and the architectural concept.
- `characterSpaces` holds the five spaces (The Highlands, The Nest, The Hearth, Blooming Valley, The Dune) with their function, inspiration, text, colour and handwritten note. Each is shown as its own visual story: an arched window onto an original illustrated scene (`src/components/concept/spaces/SpaceArt.tsx`), taped film-still prints and the text. The Dune also lists its three influences (Luisa, Dolores, Bruno) as separate cards.
- `spatialTranslation` holds the *In Encanto / In Casita* table (Fig. 3.2). `conceptClosing` holds the closing statement.
- **Film stills:** these work the same way as on the homepage (see below). Character portraits are shared with `src/content/encanto.ts`, so setting a portrait's `image` there fills it on both pages. The other slots (the mountains, Abuela with the family, Julieta cooking, Isabela's flowers, sand textures, a Colombian mountain landscape) are set in `characterSpaces[].stills`.

### Chapter III, sections 3.2–3.6 (`/concept`)
All text and data is in `src/content/concept.ts`. The photos are listed once in `src/content/media.ts`, under `refs` (moodboard and furniture references) and `textures` (material close-ups). They are Unsplash photographs chosen for the Colombian colonial / Encanto direction, and any of them can be swapped for your own images.

- **3.2 Design narrative:** `narrative` holds three chapters (label, title, subtitle, body). Each has a small hand-drawn line sketch (`NarrativeChapters.tsx`), joined by a dotted path.
- **3.3 Moodboard:** `moodboard` and `moodTags`. The tags are Architecture, Colour, Texture, Nature, Furniture, Light, Family and Encanto, and they drive the filters.
- **3.4 Colour palette:** `palette` holds six colours. Clicking a swatch copies its hex (with a fallback for browsers that block the clipboard API). `paletteApplications` and `paletteContinuity` show how each space uses the palette.
- **3.5 Material board:** `materials` holds 22 samples in the 8 `materialGroups`. Each sample has a `shape` (chip, slab, tile, plank, brick, disc, rooftile, fabric) that sets how it is cut on the board, and an optional `tint` (e.g. the terracotta-toned plaster). On desktop the samples sit on one composed board. Their positions are the `layout` table in `MaterialBoard.tsx`, so add an entry there for any new sample. On phones and tablets they are grouped by material. Hovering a sample lifts it and shows its label; clicking opens it in the lightbox. No manufacturers or specifications are listed, only the intended use.
- **3.6 Furniture & lighting:** `furnitureIntro` and `furnitureAndLighting` (each with a short caption) feed the existing carousel.

### Research journal (homepage, pages 01–02)
`problemIdentification` (three barriers plus the design opportunity) and `research` (four methods and the research scope: 2 literature sources, 2 precedent studies, 1 live case study; surveys and interviews not conducted) in `src/content/home.ts`.

### Pending images
Which images have been supplied and which are still pending (Encanto portraits and case-study originals) is tracked in **`PENDING_ASSETS.md`**. Update it whenever an image arrives.

### The Inspiration (Encanto)
The homepage's *Inspiration* section (`#inspiration`, components in `src/components/home/encanto/`) has five parts: *A house full of stories* (six film-still slots + the designer's text), the six characters (Abuela Alma, Bruno, Luisa, Isabela, Dolores, Julieta), *A family, in all its colours* (the film clip), *The Casita* and *From Encanto to CASITA*. All its text is in `src/content/encanto.ts`.

- **Characters:** each portrait card reveals, on hover, focus or tap, what the character represents and the Casita space it inspired (`represents`, `inspired`). These are the designer's interpretations, and a note under the cards says so. On phones the cards scroll sideways.
- **Film stills:** the *A house full of stories* collage has four frames, all filled with the designer's own images in `public/images/encanto/` (Casita exterior, the family's doors, the courtyard, the living house & tiles); frames with no image were removed rather than left empty. The six character portraits (*One family, different burdens*) are the designer's own images in `public/images/encanto/` (abuela, bruno, luisa, isabela, dolores, julieta). They are full-length figures cropped into the 3:4 / 4:5 frame from the top (`position: "object-top"` on the image), so each face stays in view; the same portraits fill the matching slots on `/concept`. A slot without an `image` shows a plain dashed "Original image pending" frame.
- **Film clip:** `FamilyClip.tsx` embeds the official "The Family Madrigal" video (DisneyMusicVEVO, `familyClip.videoId`) with YouTube's own player (youtube-nocookie). It only loads as the section nears the viewport, never autoplays, and plays 00:00–01:17 only: the player's `end` setting stops it at 77 s, and a check every 250 ms also catches seeking past 01:17 and cues the clip back to the start. Nothing is downloaded or re-hosted.

## Ceiling & lighting library

A 3D library of ceilings and light fittings for the Casita scheme, built with three.js (`three`, `@react-three/fiber`, `@react-three/drei`). Its test page (`/renders/lighting`) was removed with Chapter V; the components are kept for when the model arrives.

- **Not the building.** The page shows the pieces in a neutral 18 × 8 m test bay with a garden strip. Nothing in it is Casita's plan, rooms or dimensions. Once the SketchUp model is exported as GLB (`public/models/casita-full.glb`, `casita-ground-floor.glb`, `casita-first-floor.glb`, with rooms named and ceilings on their own tag), the same components are placed into its rooms. Walls, openings, furniture and room sizes stay exactly as modelled.
- **Ceilings** (`src/components/lighting/ceilings.tsx`): `BeamCeiling` (lime plaster between timber beams), `RafterCeiling` (pitched rafters), `CoveCeiling` + `coveRuns()` (plaster with a recessed perimeter cove), `TerracottaCoffers` (timber coffers with terracotta tiles), `PergolaRafters` (open garden pergola). Each takes `width`, `depth`, `height` and `position` in metres, so it can be sized to a room.
- **Fittings** (`fixtures.tsx`), real geometry at real heights: woven cane pendant, ceramic pendant, brass chandelier, lantern sconce, recessed downlight, concealed cove LED, linear task pendant, accent spot, path bollard, garden post lantern and garden uplight. Each fitting gives light in physical units: lumens converted to candela, with inverse-square falloff and a colour temperature in kelvin. Coves and linear lights use soft area lights. The key fittings cast shadows; the woven cane casts its weave.
- **Controls** (`LightingPanel.tsx`, state in `state.tsx`): lights on/off, day/night (sun and sky in lux with a matching camera exposure), warm ambient (2300 K, task light softened), a dimmer, and a toggle per layer: ceiling lights, decorative, task, accent, pathway, garden & outdoor. **Ceilings** can be hidden while the fittings stay visible. **Labels** name each fitting; they start off on phones.
- **The scheme, space by space** is in `src/content/lighting.ts`: The Highlands, The Nest, The Hearth, Blooming Valley, The Dune, the workshop and activity spaces, and circulation. Each entry lists its ceiling, fittings, colour temperature and control. Edit the text there.

---

## The storybook artwork

All the illustration is hand-built SVG and CSS in `src/components/illustration/`, so nothing needs an image file:

| Component | What it is | Use it for |
|---|---|---|
| `CasitaHouse` | The illustrated Colombian colonial house: tile roof, timber balcony, shutters that open, bell-tower, bougainvillea, palms, banana leaves, and doors that swing open in 3D. Layers drift with the pointer. | Props: `open` (doors), `doorProgress` (drive the doors from scroll), `onDoorClick`, `pointer` (parallax), `butterflies`, `foreground`, `animateIn`. Used in the hero and the footer. |
| `WindowFrame` | A timber window around any image, with shutters that open on scroll and optional bougainvillea. | Wrap photos: `<WindowFrame shape="arch" flowers="right">…</WindowFrame>` |
| `Botanical` | Bougainvillea branch, banana leaf, fern or sprig. | Corner decorations (`kind`, `flip`, `sway`). |
| `Annotation` | A handwritten (Caveat) margin note with an arrow that draws itself on scroll. | `<Annotation arrow="down-left">note</Annotation>` |
| `DottedPath` | A dotted route that draws itself on scroll. | Connecting items on a page. |
| `Butterfly` | A small butterfly on a slow flight loop. | Decoration only. |

Colours inside the illustrations use the brand palette. The house's colours are the `C` object at the top of `CasitaHouse.tsx`.

### Interactions
- **Open the doors** (home hero): the doors swing in, the view moves through the doorway in a warm light, and you land at *The story behind CASITA*. Clicking the drawn door does the same.
- **Cursor** (desktop mouse only, off with reduced motion): a small ring follows the normal cursor. Over an element with `data-cursor="flower"` it becomes a bloom; over `data-cursor="open"` it reads OPEN. Add those attributes to any new element.
- **Page turns**: moving between chapters turns a parchment page showing the chapter name (`src/app/template.tsx`). The first page of a visit uses the intro loader instead.
- **Ambient sound**: the equaliser button in the header turns on a soft breeze, birdsong, and a door creak when the doors open. It is generated in the browser (no audio files), is **off by default, never autoplays**, and isn't remembered between visits (`src/components/sound/AmbientSound.tsx`).

## Adding things later

| To add… | Do this |
|---|---|
| A 4th case study | Copy an object in `caseStudies.ts` and give it a new `slug`. The index, detail page and prev/next links update automatically. Set `kind`, `label`, and optionally `headings` (section names), `facts` (hero fact file), `sheet` (full A3 sheet at the end) and `sources`. Drawings cropped from the A3 sheets live in `public/images/case-studies/<study>/`; the Amaha page uses the designer's own photographs in `public/images/case-studies/amaha/` via `amaha(...)`, each with a `frame` (its own aspect ratio) so it is not cropped to the template's default shape. A study with no drawings sets `diagrams: []` and that grid is not shown. |
| The 3D model / renders (Chapter V) | Restore `src/app/renders/` (and, if wanted, `src/components/home/EnterCasita.tsx`) from git history, add the Step Inside item back to `nav` in `site.ts`, then add the viewer. Renders go in `renders` in `renders.ts`. |
| Moodboard images | Add to `moodboard` in `concept.ts` (`size`: sm / md / tall / wide / lg; `tags` drive the filters). |
| Materials | Add to `materials` in `concept.ts`. |
| More drawings | Add a `Media` item to a group's `items` (more sheets) or a new group to `diagramGroups` (a new tab). |
| A new page (About, Contact, Design Development, Walkthrough video…) | Create `src/app/<name>/page.tsx` using `PageHero`, `SectionHeading`, `Figure`, `Filmstrip`, `NextChapter`, then add it to `nav` in `site.ts`. It appears in the header, the mobile menu, the footer, the home-page chapter doors and the "next chapter" links. |
| Videos | Drop an `.mp4` in `public/` and use a `<video>` inside any section; the lightbox can be extended the same way. |

---

## Design notes

- **Palette:** Deep Burgundy `#722F3E`, Warm Parchment `#D8C3A5`, Olive Green `#68734B`, Terracotta `#C47750`, Warm Cream `#E8D9C5`, plus tints derived from them (tokens in `src/app/globals.css`). Terracotta is used for fills and lines; small text uses burgundy for contrast.
- **Type:** Cormorant Garamond (headings), DM Sans (body), Caveat (handwritten annotations, class `hand`).
- **Paper:** `paper-sheet` (ruled journal page), `paper-plain`, `print` (photo print) and `tape` utility classes in `globals.css`.
- **Encanto, kept subtle:** arched "Casita door" frames, a candle-flame mark, chapter doors that swing open, and the film's ideas (doors, courtyard, candle, cracks) presented as spatial principles. The homepage *Inspiration* section names the six characters that shaped the concept, styled as a design journal rather than a fan page.
- **Motion:** clip-path image reveals, masked headline reveals, a parallax hero, a one-time intro loader per session, and page fades. Visitors with "reduce motion" turned on get static versions.
- **Accessibility:** skip link, keyboard-operable lightbox / slideshow / compare slider, ARIA tabs and states, visible focus rings, alt text on every image.

The concept is inspired by Disney's *Encanto*. This is an academic project and isn't affiliated with Disney. Any film stills added to `public/images/encanto/` are used for academic reference only.
