import type { Media } from "./types";

/**
 * TEMPORARY PLACEHOLDER IMAGERY
 * ─────────────────────────────
 * Every stock photo on the site is defined here once, by role.
 * To use real project images: drop files into /public/images/… and
 * replace the matching entry with  local("/images/…", "alt text").
 */

const unsplash = (id: string, alt: string, w = 2000): Media => ({
  src: `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`,
  alt,
  placeholder: true,
});

/** Helper for real project images placed in /public */
export const local = (src: string, alt: string, caption?: string): Media => ({
  src,
  alt,
  caption,
});

export const photos = {
  // Atmosphere / interiors
  livingWarm: unsplash("1618221195710-dd6b41faaea6", "Warm living space with low seating and timber"),
  loungeEarthy: unsplash("1615529182904-14819c35db37", "Earthy lounge with woven pendant lights"),
  livingTerracotta: unsplash("1618220179428-22790b461013", "Living room with terracotta armchair and plants"),
  livingSoft: unsplash("1631679706909-1844bbd07221", "Soft neutral lounge with round mirrors"),
  livingLight: unsplash("1616486338812-3dadae4b4ace", "Light-filled living room with layered textures"),
  livingRattan: unsplash("1615874959474-d609969a20ed", "Bedroom with rattan, linen and greenery"),
  livingGarden: unsplash("1616047006789-b7af5afb8c20", "Living room with leather sofa and plants"),
  livingBlue: unsplash("1615971677499-5467cbab01c0", "Living room with ochre sofa and plants"),
  livingGreen: unsplash("1616046229478-9901c5536a45", "Sage-toned living room with round mirror"),
  livingCozy: unsplash("1615876234886-fd9a39fda97f", "Cozy living room with tan sofa and gallery wall"),
  consoleArch: unsplash("1618219908412-a29a1bb7b86e", "Console with woven pendant and plants"),
  dining: unsplash("1617806118233-18e1de247200", "Dining table with green chairs"),
  galleryLiving: unsplash("1600210492486-724fe5c67fb0", "Living space with gallery wall and leather chairs"),
  loftBrick: unsplash("1538688525198-9b88f6f53126", "Open loft with exposed brick and dining"),
  stair: unsplash("1502005229762-cf1b2da7c5d6", "Timber stair with light pouring in"),
  bedroomCalm: unsplash("1617098900591-3f90928e8c54", "Calm bedroom with layered linen"),
  bath: unsplash("1620626011761-996317b8d101", "Bathroom with freestanding tub and plants"),
  bathStone: unsplash("1507652313519-d4e9174996dd", "Stone bathroom with soaking tub"),
  workspace: unsplash("1597072689227-8882273e8f6a", "Plaster wall with timber desk"),
  // User groups — one portrait per age group
  userChild: unsplash("1606386666595-d135abc1e3b2", "Portrait of a boy of about nine in a striped jumper"),
  userTeen: unsplash("1611178204388-1deef70ec66a", "Portrait of a teenager of about sixteen in a white T-shirt"),
  userAdult: unsplash("1770058428154-9eee8a6a1fbb", "Portrait of a smiling woman in her early forties"),
  userElder: unsplash("1665062173657-3912ae7991e0", "Portrait of a smiling grey-haired woman in her seventies"),
  userFacilitator: unsplash("1734365294763-f2b84371c0bf", "A therapist seated in a warm, lamp-lit consultation room"),
  // Chapter doors on the home page
  doorFoundation: unsplash("1709021108270-6c92c407d36c", "Sketchbook open on a desk with a watercolour drawing of an arched window and flowers"),
  doorDiscovery: unsplash("1626315869436-d6781ba69d6e", "Hospital building with a landscaped garden and trees at its entrance"),
  doorSoul: local("/images/chapters/material-board.jpg", "Colombian-inspired material board: encaustic tiles, terracotta, rattan cane, timber, woven textiles, a plant and burgundy, olive and terracotta paint chips"),
  doorBlueprint: unsplash("1786477949562-a4f175faff89", "Rough pencil sketch of a floor plan on tracing paper with markers"),
  doorInside: unsplash("1759642777167-2c33d78d6007", "Colonial arcade with arches, timber beams, painted tiles, potted plants and natural light"),
  therapyRoom: unsplash("1595846723416-99a641e1231a", "Conventional one-on-one therapy room: a therapist's desk and chair behind two armchairs set facing each other"),
  nook: unsplash("1532372320572-cda25653a26d", "Timber side table with ceramics"),
  sideTable: unsplash("1611486212557-88be5ff6f941", "Timber side table with books"),
  sofaDetail: unsplash("1567016432779-094069958ea5", "Terracotta sofa detail with cushions"),
  sofaGreen: unsplash("1555041469-a586c61ea9bc", "Deep green velvet sofa"),
  chairOchre: unsplash("1586023492125-27b2c045efd7", "Ochre lounge chair"),
  chairWood: unsplash("1506439773649-6e0eb8cfb237", "Timber ladder-back chair in a garden"),
  pendantBrass: unsplash("1540932239986-30128078f3c5", "Brass pendant lights"),
  pendantSimple: unsplash("1513506003901-1e6a229e2d15", "Simple pendant against teal wall"),
  candle: unsplash("1603006905003-be475563bc59", "Candle glowing in warm light"),
  ceramics: unsplash("1565193566173-7a0ee3dbe261", "Ceramic vessels with dried stems"),
  linenRail: unsplash("1558769132-cb1aea458c5e", "Linen garments on a rail"),
  plant: unsplash("1501004318641-b39e6451bec6", "Single plant cutting"),
  flowers: unsplash("1490750967868-88aa4486c946", "Golden flowers in sunlight"),
  // Family / people (used for the user & healing narrative)
  cartagena: unsplash("1536308037887-165852797016", "Colonial street in Cartagena, Colombia, with timber balconies and bougainvillea"),
  familySunset: unsplash("1511895426328-dc8714191300", "Family silhouetted together at sunset"),
  familyPlay: unsplash("1609220136736-443140cffec6", "Parent playing with children"),
  // Exteriors / architecture
  exteriorTimber: unsplash("1600566753190-17f0baa2a6c3", "Timber-clad house with courtyard"),
  exteriorDusk: unsplash("1600585154340-be6161a56a0c", "House glowing at dusk among trees"),
  exteriorNight: unsplash("1600566753376-12c8ab7fb75b", "Lit facade at night"),
  exteriorModern: unsplash("1600047509807-ba8f99d2cdde", "Contemporary house with timber facade"),
  // Textures
  plaster: unsplash("1533035353720-f1c6a75cd8ab", "Lime plaster texture", 1200),
  linen: unsplash("1528458909336-e7a0adfed0a5", "Natural linen texture", 1200),
  brick: unsplash("1495578942200-c5f5d2137def", "Fired clay brick texture", 1200),
  paper: unsplash("1615800098779-1be32e60cca3", "Soft paper texture", 1200),
} satisfies Record<string, Media>;

/** Local placeholder diagrams generated in /public/diagrams */
export const diagram = (file: string, alt: string, caption?: string): Media => ({
  src: `/diagrams/${file}`,
  alt,
  caption,
  width: 1600,
  height: 1100,
  placeholder: true,
});
