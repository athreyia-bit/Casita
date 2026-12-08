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

/**
 * Concept references for Chapter III (moodboard, material samples,
 * furniture & lighting). Unsplash photographs chosen to match the
 * Colombian colonial / Encanto direction; swap any for your own images.
 */
export const refs = {
  // Architecture
  balconiesFlowers: unsplash("1646008506815-9a78179e1d76", "Colonial street with wooden balconies overflowing with flowers"),
  courtyardBalcony: unsplash("1763762626519-e096aa376ba9", "Colonial courtyard with a carved wooden balcony around a central tree"),
  arcade: unsplash("1678885406885-a40347964a70", "Colonial building with an arcade of arches and balconies"),
  courtyardArches: unsplash("1767034242054-5f0bd9259377", "Courtyard with stone arches, potted plants and a staircase"),
  doorBrickArch: unsplash("1753301157888-6b902fccbf28", "Timber door framed by stone and an arched brick surround"),
  roofTiles: unsplash("1600612707884-c424a2ba812e", "Terracotta tiled roofs among green trees"),
  colourfulFacades: unsplash("1536308037887-165852797016", "Row of colourful colonial houses"),
  mustardFacade: unsplash("1715503485392-162cf3b56a77", "Mustard-yellow colonial facades with purple bougainvillea"),
  // Colour & Encanto
  doorBougainvillea: unsplash("1687936682320-93480a2a69bf", "Blue door framed by purple bougainvillea"),
  paintedDoor: unsplash("1578359590828-9c4c0ea097bc", "Timber door painted blue, green and orange"),
  doorLanterns: unsplash("1786468539361-cd953223d4c1", "Large arched timber door lit by warm wall lanterns at night"),
  // Nature
  bougainvillea: unsplash("1529916005909-d8be62bd4935", "Close-up of pink bougainvillea flowers"),
  courtyardTree: unsplash("1784308992954-6c953b02f0a0", "Green courtyard garden with a central tree surrounded by traditional buildings"),
  clayPotFlowers: unsplash("1759250451669-2487eaf9ce0c", "Large terracotta pot of pink flowers against a textured wall"),
  // Light
  goldenCorridor: unsplash("1795833962500-5c266eaabebb", "Corridor with orange walls and tiled floor in warm golden light"),
  brickArchShadows: unsplash("1794968714117-a35c3eef4f58", "Brick arches casting long shadows in low golden light"),
  archDaylight: unsplash("1765464640415-fa38b315ca4d", "Sunlight streaming through arched windows into a stone corridor"),
  // Family
  cookingGenerations: unsplash("1761839258803-21515f43190c", "A grandfather and his grandchildren preparing food together in a kitchen"),
  familyCooking: unsplash("1761839258568-fd466a93f68b", "A family cooking together in a bright kitchen"),
  sharedFeast: unsplash("1746635732995-ab5c6118d5a7", "People gathered around a table of shared dishes"),
  // Furniture
  rusticDining: unsplash("1780246033546-71c916b1754a", "Rustic dining room with a timber table, chairs and a hutch"),
  timberTable: unsplash("1785059938231-6ff13482c994", "Long rustic timber dining table seen from above"),
  caneDiningChairs: unsplash("1714836986273-9a62b37f55fa", "Timber table laid for a meal with woven cane dining chairs"),
  caneSofa: unsplash("1757889693447-85ca7dac5526", "Cane sofa with floral cushions"),
  wickerArmchair: unsplash("1790469337186-5b3ceddb2e87", "Woven armchair with a cushion on a brick patio"),
  caneChairDoorway: unsplash("1647719803189-a34eeedb1779", "Cane armchair beside a doorway"),
  terracottaArmchair: unsplash("1754373384077-159ba0c452b9", "Rounded timber armchair with terracotta upholstery beside shelves and flowers"),
  oliveArmchair: unsplash("1583100913826-8ece132107d1", "Timber armchair with green upholstery"),
  orangeRoom: unsplash("1790343434182-872b9d1539c3", "Timber armchairs and a low table on a tiled floor against orange walls"),
  timberBench: unsplash("1764416954659-61e834c7142b", "Old timber bench on a stone patio"),
  wovenStools: unsplash("1781495144410-04fbee0319bc", "Woven stools and timber tables outside a traditional building"),
  courtyardSofa: unsplash("1760304979421-49e6f667774c", "Timber outdoor sofa with colourful cushions"),
  ceramicShelves: unsplash("1777451440787-3f5bc84b8834", "Shelves filled with handmade ceramic vases and bowls"),
  pottery: unsplash("1771830936988-a91fc210b563", "Collection of rustic pottery on shelves"),
  // Lighting
  rattanPendant: unsplash("1786366762264-c761aa02942c", "Woven rattan pendant hanging from a slatted timber ceiling"),
  wovenPendants: unsplash("1783796981547-312dfc8024dc", "Warm glow from two woven pendant lights"),
  wovenLamps: unsplash("1760097776607-7e05b1ece560", "Woven lamps lighting a room with a warm glow"),
  pendantOverTable: unsplash("1786114225140-dd0551515cd3", "Glowing pendant light above a dark timber table"),
  sconceRedWall: unsplash("1793600172061-0954170c4e98", "Wall sconce with a textured glass shade on a red and orange wall"),
  stoneWallLights: unsplash("1796152481037-455a10f5eb35", "Wall lights casting warm light across a textured orange stone wall"),
  brickArchway: unsplash("1782758205787-3be06f40487f", "Warmly lit brick archway with decorative plates and a plant"),
  lanternTiles: unsplash("1774284212200-4477e13ac445", "Ornate lantern against a hand-painted tiled wall"),
};

/** Close-up textures used as material samples on the material board */
export const textures = {
  limePlaster: unsplash("1606208594041-3dfd470247ce", "Warm, rough lime plaster surface", 1200),
  naturalPlaster: unsplash("1533628635777-112b2239b1c7", "Textured natural plaster surface", 1200),
  stoneFloor: unsplash("1780891489739-5c8ffc815ac3", "Natural stone paving in brown and grey", 1200),
  roughStone: unsplash("1542732056-648731297c97", "Close-up of a natural stone surface", 1200),
  terracottaTiles: unsplash("1605696420965-9247f11e1acd", "Terracotta floor tiles", 1200),
  patternedTerracotta: unsplash("1744168915653-8a88052fce29", "Handmade patterned ceramic floor tiles", 1200),
  lightTimber: unsplash("1768591189203-8c05a55a36f5", "Light, warm timber grain", 1200),
  darkTimber: unsplash("1576092762791-dd9e2220abd1", "Dark rustic timber with visible grain", 1200),
  brick: unsplash("1518714049508-96a3054cdaef", "Weathered terracotta brick in a running bond", 1200),
  tileBlue: unsplash("1771843471340-7387d7d903ce", "Blue and white hand-painted floral tiles", 1200),
  tileTerracottaBlue: unsplash("1606830092976-73c3556535ff", "Orange and blue patterned ceramic tile", 1200),
  tileMulti: unsplash("1782364742423-aa0fea38505e", "Colourful decorative tiles with geometric and floral patterns", 1200),
  tileMustard: unsplash("1768502233087-b9e9fa289b89", "Colourful hand-painted tiles set into a mustard-yellow tiled wall", 1200),
  cane: unsplash("1781232756159-97eba33dc051", "Woven cane with an open hexagonal pattern", 1200),
  rattan: unsplash("1789655467898-d0a0211455ed", "Diagonal rattan weave in warm light", 1200),
  wovenFibre: unsplash("1777332546255-818d0cc8aff9", "Close-up of a woven natural fibre", 1200),
  roofTile: unsplash("1614418583513-8e96d9160333", "Close-up of traditional terracotta roof tiles", 1200),
  timberCeiling: unsplash("1760263444336-fa39394d0d23", "Timber beams and planks of a ceiling", 1200),
  linen: unsplash("1528458909336-e7a0adfed0a5", "Warm woven natural fabric", 1200),
  colourWeave: unsplash("1537917509981-11951422446f", "Close-up of a multicoloured woven textile", 1200),
  stripedTextile: unsplash("1591011094220-0d66c676a6f7", "Striped woven textile in red, yellow, green and blue", 1200),
};
