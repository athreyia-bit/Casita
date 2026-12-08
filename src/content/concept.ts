import { characters, type FilmStill } from "./encanto";
import { photos, refs, textures } from "./media";
import type { MaterialSample, MoodItem, Swatch } from "./types";

/**
 * CONCEPT, MOODBOARD & MATERIAL BOARD
 * Film references below are factual; how CASITA translates them is left
 * as [bracketed] prompts for the designer to confirm or rewrite.
 */

export const conceptIntro = {
  title: "A house that is part of the family.",
  body: "In Disney's Encanto, the Casita is more than a building. It shelters the Madrigal family, answers to them, remembers them — and when the family fractures, the house cracks with it. CASITA takes that idea literally and quietly: an interior that represents family, belonging, relationships, memories and togetherness.",
  image: photos.candle,
};

/** The film → the space. Edit `translation` to describe your design move. */
export const encantoParallels = [
  {
    motif: "The living house",
    film: "The Casita moves, responds and cares for the family who live in it.",
    translation: "[How the interior responds to its users — e.g. adaptable rooms, operable partitions.]",
    image: photos.livingLight,
  },
  {
    motif: "The doors",
    film: "Each family member has a door of their own that opens onto a room shaped around them.",
    translation: "[How individual identity is honoured — e.g. personal alcoves or age-specific rooms.]",
    image: photos.consoleArch,
  },
  {
    motif: "The courtyard",
    film: "Life gathers in the central courtyard, with every room opening onto it.",
    translation: "[How the plan gathers the family — e.g. a shared heart all spaces look onto.]",
    image: photos.dining,
  },
  {
    motif: "The candle",
    film: "A single candle carries the family's story and is kept alight by all of them.",
    translation: "[How memory and continuity are expressed — e.g. light, a hearth, a memory wall.]",
    image: photos.candle,
  },
  {
    motif: "The cracks",
    film: "Rifts in the family appear as cracks in the walls — and are repaired together.",
    translation: "[How repair and reconciliation are spatialised.]",
    image: photos.plaster,
  },
];

/** 3.3 Design narrative — three chapters, the designer's own words */
export const narrative = [
  {
    label: "Chapter I",
    title: "Rethinking the room",
    subtitle: "From clinical to comfortable.",
    body: "The project began with questioning the conventional approach to family therapy. Instead of placing families in formal assessment rooms, I explored how the environment itself could encourage interaction. The intention was to create a setting where healing could happen through everyday activities, shared experiences and informal conversations.",
    sketch: "room" as const,
  },
  {
    label: "Chapter II",
    title: "A house with a soul",
    subtitle: "Finding inspiration in Encanto.",
    body: "Encanto introduced the idea of a house that was more than a structure — it was a living part of the family. The individual struggles of the Madrigals, their different personalities and the spaces that brought them together became the foundation for my design language. Colombian colonial architecture, colourful facades, courtyards, arches and lush planting informed the visual identity of Casita.",
    sketch: "house" as const,
  },
  {
    label: "Chapter III",
    title: "Spaces that bring us together",
    subtitle: "Translating emotion into experience.",
    body: "The final concept translated these inspirations into five character-inspired spaces. From the welcoming Highlands and the gathering-focused Nest to the collaborative Hearth, nurturing Blooming Valley and sensory-focused Dune, each space has a distinct purpose. Together, they create a workshop-based environment where families can reconnect through cooking, gardening, conversation, creativity and sensory exploration.",
    sketch: "spaces" as const,
  },
];

/* ── 3.1 Concept development ─────────────────────────────────────────
 * From a story about a house to a house that holds stories.
 * All copy below is the designer's own. Film stills: add files to
 * /public/images/encanto/ and set `image` on a slot (see encanto.ts).
 * Character portraits are shared with the homepage, so setting a
 * portrait's image in encanto.ts fills it here too. */

export const conceptEvolution = {
  body: [
    "The concept for Casita began with a question: what if family healing didn't always have to happen around a table, in a formal assessment room, or through structured conversations?",
    "Conventional family therapy often places the responsibility of healing on verbal communication. But not every family member finds it easy to express what they feel, and not every generation connects in the same way.",
    "I wanted to explore a different approach — one where families could reconnect through shared experiences, everyday activities and spaces that encourage interaction naturally.",
    "Inspired by Encanto, I began looking at the Madrigal family's individual struggles and how their house became the one place that held them together.",
    "Each character represented a different emotional experience, and these experiences gradually translated into the identity of my spaces.",
    "Instead of designing conventional therapy rooms, I reimagined them as places to gather, cook, create, explore and decompress.",
    "The result is Casita: a family healing centre where the process of reconnecting begins not with a diagnosis, but with the experience of being together.",
  ],
};

/** The evolution graphic: each step is drawn from the text above. */
export const evolutionSteps: { phase: "question" | "film" | "space"; label: string; text: string }[] = [
  { phase: "question", label: "A question", text: "What if family healing didn't always have to happen around a table?" },
  { phase: "question", label: "Not only words", text: "Not every family member finds it easy to express what they feel." },
  { phase: "question", label: "Shared experiences", text: "Reconnecting through everyday activities and spaces." },
  { phase: "film", label: "Encanto", text: "The house that held the Madrigal family together." },
  { phase: "film", label: "The characters", text: "Each one a different emotional experience." },
  { phase: "space", label: "The spaces", text: "Places to gather, cook, create, explore and decompress." },
  { phase: "space", label: "Casita", text: "Reconnecting begins with the experience of being together." },
];

export const evolutionPhases = {
  question: "The question",
  film: "The film's emotional narrative",
  space: "The architectural concept",
};

const portrait = (id: string): FilmStill => {
  const c = characters.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown character ${id}`);
  return c.portrait;
};

export type SpaceInfluence = {
  character: string;
  /** What the character brings to the space */
  idea: string;
  body: string;
  color: string;
  still: FilmStill;
};

export type CharacterSpace = {
  id: string;
  number: string;
  name: string;
  function: string;
  inspiration: string;
  body: string[];
  color: string;
  /** Which illustration frames the space */
  motif: "highlands" | "nest" | "hearth" | "valley" | "dune";
  /** Handwritten margin note — words taken from the description */
  note: string;
  stills: FilmStill[];
  influences?: SpaceInfluence[];
};

export const spacesIntro = {
  eyebrow: "The spaces",
  title: "Five character-inspired spaces.",
};

export const characterSpaces: CharacterSpace[] = [
  {
    id: "highlands",
    number: "01",
    name: "The Highlands",
    function: "Waiting area",
    inspiration: "The mountains surrounding and protecting the Madrigal home.",
    body: [
      "The Highlands is envisioned as a welcoming landscape where families can pause, settle in and feel protected before beginning their journey. It replaces the conventional waiting room with a more relaxed, home-like environment.",
    ],
    color: "#68734B",
    motif: "highlands",
    note: "pause, settle in, feel protected",
    stills: [
      { slot: "Film still — the mountains around the Madrigal home", note: "the mountains that protect" },
      { slot: "Reference — Colombian mountain landscape", note: "Colombian highlands" },
    ],
  },
  {
    id: "nest",
    number: "02",
    name: "The Nest",
    function: "Discussion pods",
    inspiration: "Abuela.",
    body: [
      "Rather than formal assessment rooms, The Nest offers intimate discussion spaces where family members can sit together, listen and understand one another.",
      "Inspired by Abuela's desire to keep the family together, the space reinterprets family unity into an environment for meaningful conversations and shared understanding.",
    ],
    color: "#722F3E",
    motif: "nest",
    note: "sit together, listen, understand",
    stills: [portrait("abuela"), { slot: "Film still — Abuela with the family", note: "keeping the family together" }],
  },
  {
    id: "hearth",
    number: "03",
    name: "The Hearth",
    function: "Kitchen workshop",
    inspiration: "Julieta.",
    body: [
      "Julieta's healing gift comes through food. The Hearth explores the emotional connection created through cooking and sharing meals.",
      "Families prepare food together, participate in workshops and rediscover the comfort of everyday rituals. Here, healing happens through collaboration, nourishment and the simple act of sitting down for a meal.",
    ],
    color: "#B5843C",
    motif: "hearth",
    note: "healing through nourishment",
    stills: [portrait("julieta"), { slot: "Film still — Julieta cooking in the kitchen", note: "healing through food" }],
  },
  {
    id: "valley",
    number: "04",
    name: "Blooming Valley",
    function: "Garden area",
    inspiration: "Isabela.",
    body: [
      "Blooming Valley becomes a shared garden where families can plant, nurture and grow together. Inspired by Isabela's ability to create and nurture flowers, the space encourages patience, creativity and shared responsibility.",
      "The garden can also provide fresh produce for The Hearth, connecting the spaces through a cycle of growing, harvesting and cooking.",
    ],
    color: "#C98A7A",
    motif: "valley",
    note: "growing → harvesting → cooking",
    stills: [portrait("isabela"), { slot: "Film still — Isabela's flowers", note: "plant, nurture, grow" }],
  },
  {
    id: "dune",
    number: "05",
    name: "The Dune",
    function: "Sensory decompression room",
    inspiration: "Luisa, Dolores and Bruno.",
    body: [
      "The Dune combines different sensory experiences to create a space for individual decompression.",
      "Through sound, touch and visual stimulation, the room offers an opportunity to slow down, explore and regulate sensory experiences.",
    ],
    color: "#C47750",
    motif: "dune",
    note: "slow down, explore, regulate",
    stills: [{ slot: "Reference — sand & tactile textures", note: "sand, touch, sound" }],
    influences: [
      {
        character: "Luisa",
        idea: "Strength",
        body: "Luisa's strength informs the idea of finding inner resilience.",
        color: "#C47750",
        still: portrait("luisa"),
      },
      {
        character: "Dolores",
        idea: "Sound",
        body: "Dolores inspires the use of sound and auditory experiences.",
        color: "#8F9773",
        still: portrait("dolores"),
      },
      {
        character: "Bruno",
        idea: "Sand",
        body: "Bruno's association with sand and his isolated, introspective world informs the tactile sand experience.",
        color: "#68734B",
        still: portrait("bruno"),
      },
    ],
  },
];

/** "In Encanto / In Casita" — the spatial translation table. */
export const spatialTranslation = {
  eyebrow: "Spatial translation",
  title: "In Encanto, in Casita.",
  headers: ["In Encanto", "In Casita"] as const,
  rows: [
    ["The living house", "A welcoming, home-like family environment"],
    ["The family", "Spaces that encourage shared experiences"],
    ["The courtyard", "Blooming Valley and outdoor connection"],
    ["The kitchen and food", "The Hearth and collaborative cooking"],
    ["Individual gifts", "Character-inspired spatial identities"],
    ["The family's struggles", "Spaces for expression, understanding and decompression"],
  ] as [string, string][],
};

export const conceptClosing = {
  statement:
    "Five spaces, inspired by different stories, brought together by one idea: healing happens when families find their way back to one another.",
  note: "Casita is not a literal recreation of Encanto. It is an architectural interpretation of its emotional message, translated into a workshop-based family healing environment.",
};

/** 3.4 Moodboard — a Colombian colonial family home, filtered by theme */
export const moodboard: MoodItem[] = [
  { ...refs.balconiesFlowers, size: "lg", tags: ["Architecture", "Colour", "Nature"], caption: "Timber balconies and flowers" },
  { ...refs.bougainvillea, size: "sm", tags: ["Nature", "Colour"], caption: "Bougainvillea pink" },
  { ...refs.doorBougainvillea, size: "tall", tags: ["Colour", "Nature", "Encanto"], caption: "A door framed by flowers" },
  { ...refs.cookingGenerations, size: "wide", tags: ["Family"], caption: "Cooking across generations" },
  { ...textures.tileMulti, size: "sm", tags: ["Texture", "Colour"], caption: "Hand-painted ceramic tiles" },
  { ...refs.courtyardBalcony, size: "md", tags: ["Architecture", "Nature"], caption: "A courtyard around a tree" },
  { ...refs.goldenCorridor, size: "md", tags: ["Light", "Colour"], caption: "Warm, golden light" },
  { ...refs.rusticDining, size: "lg", tags: ["Furniture", "Family"], caption: "A rustic family dining room" },
  { ...refs.paintedDoor, size: "sm", tags: ["Colour", "Encanto"], caption: "Expressive painted doors" },
  { ...refs.arcade, size: "wide", tags: ["Architecture", "Light"], caption: "Colonial arches" },
  { ...textures.limePlaster, size: "sm", tags: ["Texture"], caption: "Lime plaster" },
  { ...refs.mustardFacade, size: "md", tags: ["Colour", "Architecture", "Nature"], caption: "Mustard walls, bougainvillea" },
  { ...refs.caneSofa, size: "md", tags: ["Furniture", "Texture"], caption: "Cane and floral cushions" },
  { ...refs.brickArchShadows, size: "md", tags: ["Light", "Texture", "Architecture"], caption: "Arches and long shadows" },
  { ...refs.sharedFeast, size: "md", tags: ["Family"], caption: "A table to gather around" },
  { ...refs.doorLanterns, size: "tall", tags: ["Encanto", "Light", "Architecture"], caption: "A door that glows" },
  { ...textures.brick, size: "sm", tags: ["Texture"], caption: "Exposed terracotta brick" },
  { ...refs.courtyardTree, size: "wide", tags: ["Nature", "Architecture"], caption: "Courtyard garden" },
  { ...refs.wovenPendants, size: "sm", tags: ["Light", "Furniture"], caption: "Woven pendants" },
  { ...refs.clayPotFlowers, size: "md", tags: ["Nature", "Texture"], caption: "Clay pot, flowering plants" },
  { ...refs.colourfulFacades, size: "md", tags: ["Colour", "Architecture"], caption: "Colourful facades" },
  { ...textures.cane, size: "sm", tags: ["Texture", "Furniture"], caption: "Woven cane" },
  { ...refs.familyCooking, size: "md", tags: ["Family"], caption: "Cooking together" },
  { ...refs.doorBrickArch, size: "md", tags: ["Architecture", "Texture", "Encanto"], caption: "Timber door, brick arch" },
  { ...refs.archDaylight, size: "wide", tags: ["Light", "Architecture"], caption: "Filtered daylight" },
  { ...refs.roofTiles, size: "sm", tags: ["Architecture", "Colour"], caption: "Terracotta roofs" },
  { ...photos.candle, size: "sm", tags: ["Encanto", "Light"], caption: "The candle" },
  { ...refs.courtyardArches, size: "md", tags: ["Architecture", "Nature", "Encanto"], caption: "Arches, plants, a stair" },
];

export const moodTags = ["All", "Architecture", "Colour", "Texture", "Nature", "Furniture", "Light", "Family", "Encanto"];

/** 3.5 Colour palette */
export const palette: Swatch[] = [
  { name: "Bougainvillea", hex: "#8E354D", role: "Expressive, warm and inspired by Colombian flowering plants." },
  { name: "Terracotta", hex: "#C47750", role: "Grounding and earthy, representative of clay, brick and traditional roof tiles." },
  { name: "Marigold", hex: "#D9A441", role: "Energetic and playful, inspired by flowers and the warmth of Encanto." },
  { name: "Olive", hex: "#68734B", role: "Natural and calming, connecting the interiors to lush gardens." },
  { name: "Jade", hex: "#367B70", role: "A refreshing shade inspired by colourful Colombian architectural details and decorative tiles." },
  { name: "Warm Plaster", hex: "#E8D9C5", role: "A soft neutral inspired by lime plaster and natural stone." },
];

export const paletteIntro =
  "Six colours drawn from Colombian flowers, clay, gardens and plaster. Hover over a colour to read its character; click to copy its value.";

/** How each space leans on the palette. `colors` are palette names; `notes` are tones described in words. */
export const paletteApplications = [
  { space: "The Highlands", colors: ["Olive", "Warm Plaster"], notes: [] },
  { space: "The Nest", colors: [], notes: ["Warm neutrals", "Muted earthy tones"] },
  { space: "The Hearth", colors: ["Terracotta", "Marigold"], notes: [] },
  { space: "Blooming Valley", colors: ["Olive", "Jade"], notes: ["Floral accents"] },
  { space: "The Dune", colors: [], notes: ["Sandy neutrals", "Restrained natural accents"] },
];

export const paletteContinuity =
  "Warm Plaster and earthy neutrals run through every space as a shared background, so the house reads as one home. Each space then leans on its own accents — olive for The Highlands, terracotta and marigold for The Hearth, olive and jade for Blooming Valley — giving it a personality of its own without breaking the whole.";

/** 3.6 Material board */
export const materialStrategy =
  "The material palette for Casita draws from the warmth and craftsmanship of Colombian colonial architecture. Natural stone, terracotta, timber, exposed brick and handmade ceramic details establish a connection to traditional materials, while woven cane and textured finishes introduce a tactile, home-like quality. The selection balances visual richness with durability, ease of maintenance and comfort across different age groups. Materials are chosen to make the spaces feel welcoming, expressive and connected to nature rather than clinical.";

export const materialGroups = [
  "Wall finishes",
  "Flooring",
  "Timber",
  "Brick and masonry",
  "Decorative tiles",
  "Natural woven materials",
  "Roof and ceiling finishes",
  "Soft materials",
];

export const materials: MaterialSample[] = [
  // 01 Wall finishes
  { code: "01A", category: "Wall finishes", name: "Warm lime plaster", shape: "chip", texture: textures.limePlaster, color: "#E2CFB4", application: "Wall surfaces", description: "A warm lime plaster for walls, with a soft, hand-applied texture." },
  { code: "01B", category: "Wall finishes", name: "Textured natural plaster", shape: "chip", texture: textures.naturalPlaster, color: "#EBDDC8", tint: "#E8D9C5", application: "Wall surfaces", description: "A textured natural plaster in a subtle warm cream." },
  { code: "01C", category: "Wall finishes", name: "Terracotta-toned wall finish", shape: "chip", texture: textures.limePlaster, color: "#C47750", tint: "#C47750", application: "Wall surfaces", description: "A terracotta-toned wall finish that brings the colour of clay indoors." },
  // 02 Flooring
  { code: "02A", category: "Flooring", name: "Natural stone flooring", shape: "slab", texture: textures.stoneFloor, color: "#9C8A74", application: "Floors", description: "Natural stone flooring, with textured stone finishes for selected areas." },
  { code: "02B", category: "Flooring", name: "Terracotta tiles", shape: "tile", texture: textures.terracottaTiles, color: "#B4623F", application: "Floors", description: "Traditional terracotta floor tiles." },
  { code: "02C", category: "Flooring", name: "Handmade patterned ceramic tiles", shape: "tile", texture: textures.patternedTerracotta, color: "#C9875E", application: "Floors", description: "Handmade ceramic floor tiles with a pattern." },
  // 03 Timber
  { code: "03A", category: "Timber", name: "Warm natural timber", shape: "plank", texture: textures.lightTimber, color: "#C49A6C", application: "Furniture finishes and timber details", description: "A warm natural timber for furniture and detailing." },
  { code: "03B", category: "Timber", name: "Dark rustic timber", shape: "plank", texture: textures.darkTimber, color: "#5B3A26", application: "Timber ceiling details and furniture finishes", description: "A darker rustic wood finish for ceiling details and furniture." },
  // 04 Brick and masonry
  { code: "04A", category: "Brick and masonry", name: "Exposed terracotta brick", shape: "brick", texture: textures.brick, color: "#A8543A", application: "Masonry and feature walls", description: "Exposed terracotta brick and textured masonry details." },
  { code: "04B", category: "Brick and masonry", name: "Natural stone", shape: "slab", texture: textures.roughStone, color: "#8D8478", tint: "#D8C3A5", application: "Masonry details", description: "Natural stone for textured masonry details." },
  // 05 Decorative tiles
  { code: "05A", category: "Decorative tiles", name: "Hand-painted tile · blue", shape: "tile", texture: textures.tileBlue, color: "#3F5E8C", application: "Decorative feature surfaces", description: "A hand-painted, Colombian-inspired ceramic tile in blue." },
  { code: "05B", category: "Decorative tiles", name: "Hand-painted tile · terracotta", shape: "tile", texture: textures.tileTerracottaBlue, color: "#C47750", application: "Decorative feature surfaces", description: "A hand-painted ceramic tile in terracotta and blue." },
  { code: "05C", category: "Decorative tiles", name: "Hand-painted tile · green", shape: "tile", texture: textures.tileMulti, color: "#68734B", application: "Decorative feature surfaces", description: "A hand-painted ceramic tile with green, blue and mustard patterns." },
  { code: "05D", category: "Decorative tiles", name: "Hand-painted tile · mustard", shape: "tile", texture: textures.tileMustard, color: "#D9A441", application: "Decorative feature surfaces", description: "Colourful hand-painted tiles set against mustard." },
  // 06 Natural woven materials
  { code: "06A", category: "Natural woven materials", name: "Cane", shape: "disc", texture: textures.cane, color: "#C9A26B", application: "Furniture and detailing", description: "Woven cane, a natural-fibre detail for furniture and screens." },
  { code: "06B", category: "Natural woven materials", name: "Rattan", shape: "disc", texture: textures.rattan, color: "#B58450", application: "Furniture and lighting", description: "A rattan weave for furniture and woven light fittings." },
  { code: "06C", category: "Natural woven materials", name: "Woven natural fibre", shape: "disc", texture: textures.wovenFibre, color: "#C7A77A", application: "Natural fibre detailing", description: "A tactile woven texture of natural fibre." },
  // 07 Roof and ceiling finishes
  { code: "07A", category: "Roof and ceiling finishes", name: "Terracotta roof tiles", shape: "rooftile", texture: textures.roofTile, color: "#B05A3A", application: "Roof", description: "Traditional terracotta roof tiles." },
  { code: "07B", category: "Roof and ceiling finishes", name: "Timber ceiling", shape: "slab", texture: textures.timberCeiling, color: "#8D5A3B", application: "Ceilings", description: "Timber ceiling detailing with a natural texture." },
  // 08 Soft materials
  { code: "08A", category: "Soft materials", name: "Warm woven upholstery", shape: "fabric", texture: textures.linen, color: "#D9C7AE", application: "Upholstery", description: "A warm woven natural fabric for upholstery." },
  { code: "08B", category: "Soft materials", name: "Colourful woven textile", shape: "fabric", texture: textures.colourWeave, color: "#C47750", application: "Cushions and soft furnishings", description: "A colourful but controlled woven textile." },
  { code: "08C", category: "Soft materials", name: "Striped woven textile", shape: "fabric", texture: textures.stripedTextile, color: "#8E354D", application: "Cushions and soft furnishings", description: "A striped textile with a tactile, handmade finish." },
];

/** 3.7 Furniture & lighting */
export const furnitureIntro =
  "Furniture and lighting are selected to make Casita feel like a home rather than an institution. Communal timber tables, woven seating, comfortable upholstery and handcrafted details encourage families to gather naturally. Warm pendant lighting, soft ambient illumination and filtered daylight create intimate settings for conversation, creativity and shared activities. Each element prioritises comfort, flexibility and a sense of belonging.";

export const furnitureAndLighting = [
  { ...refs.timberTable, caption: "Communal timber dining table" },
  { ...refs.caneDiningChairs, caption: "Cane dining chairs" },
  { ...refs.rattanPendant, caption: "Woven rattan pendant" },
  { ...refs.terracottaArmchair, caption: "Rounded timber armchair, terracotta upholstery" },
  { ...refs.timberBench, caption: "Rustic timber bench" },
  { ...refs.wovenPendants, caption: "Layered woven pendants" },
  { ...refs.oliveArmchair, caption: "Timber armchair, olive upholstery" },
  { ...refs.wovenStools, caption: "Woven stools" },
  { ...refs.sconceRedWall, caption: "Warm wall sconce" },
  { ...refs.ceramicShelves, caption: "Shelving with handmade ceramics" },
  { ...refs.pendantOverTable, caption: "Pendant over the communal table" },
  { ...refs.caneSofa, caption: "Cane sofa with floral cushions" },
  { ...refs.courtyardSofa, caption: "Courtyard conversation seating" },
  { ...refs.brickArchway, caption: "Warm ambient wall lighting" },
  { ...refs.wickerArmchair, caption: "Woven armchair on the patio" },
  { ...refs.pottery, caption: "Rustic pottery" },
  { ...refs.archDaylight, caption: "Daylight through arches" },
];
