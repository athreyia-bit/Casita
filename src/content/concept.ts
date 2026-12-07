import { diagram, photos } from "./media";
import type { Material, MoodItem, Swatch } from "./types";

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

export const narrative = [
  { label: "Chapter i", title: "[Narrative stage]", body: "[Describe this stage of the design narrative.]" },
  { label: "Chapter ii", title: "[Narrative stage]", body: "[Describe this stage of the design narrative.]" },
  { label: "Chapter iii", title: "[Narrative stage]", body: "[Describe this stage of the design narrative.]" },
];

export const conceptDiagrams = [
  diagram("concept-development.svg", "Concept development diagram", "Concept development"),
  diagram("concept-translation.svg", "From film to space — translation diagram", "Concept translation"),
];

export const moodboard: MoodItem[] = [
  { ...photos.livingWarm, size: "lg", tags: ["Atmosphere"], caption: "Low, gathered seating" },
  { ...photos.ceramics, size: "tall", tags: ["Texture", "Objects"], caption: "Handmade vessels" },
  { ...photos.familySunset, size: "wide", tags: ["Family"], caption: "Together" },
  { ...photos.pendantBrass, size: "sm", tags: ["Light"], caption: "Warm metal light" },
  { ...photos.sofaDetail, size: "md", tags: ["Colour", "Texture"], caption: "Terracotta and blush" },
  { ...photos.stair, size: "tall", tags: ["Light", "Atmosphere"], caption: "Light on timber" },
  { ...photos.flowers, size: "sm", tags: ["Colour", "Encanto"], caption: "Golden bloom" },
  { ...photos.consoleArch, size: "md", tags: ["Atmosphere", "Objects"], caption: "Woven light, arched forms" },
  { ...photos.candle, size: "sm", tags: ["Light", "Encanto"], caption: "The candle" },
  { ...photos.livingGreen, size: "wide", tags: ["Colour"], caption: "Sage and oak" },
  { ...photos.linen, size: "sm", tags: ["Texture"], caption: "Raw linen" },
  { ...photos.familyPlay, size: "md", tags: ["Family"], caption: "Play" },
  { ...photos.bathStone, size: "tall", tags: ["Texture", "Atmosphere"], caption: "Stone and stillness" },
  { ...photos.chairWood, size: "md", tags: ["Objects"], caption: "Simple timber" },
  { ...photos.plaster, size: "sm", tags: ["Texture"], caption: "Lime-washed wall" },
  { ...photos.livingTerracotta, size: "lg", tags: ["Colour", "Atmosphere"], caption: "Earth tones" },
];

export const moodTags = ["All", "Atmosphere", "Colour", "Texture", "Light", "Objects", "Family", "Encanto"];

/** Site palette doubles as the project palette — edit names/hex freely */
export const palette: Swatch[] = [
  { name: "Deep Burgundy", hex: "#722F3E", role: "[Application — e.g. timber doors, accents]" },
  { name: "Warm Parchment", hex: "#D8C3A5", role: "[Application — e.g. lime plaster, linen]" },
  { name: "Olive Green", hex: "#68734B", role: "[Application — e.g. courtyard planting]" },
  { name: "Terracotta", hex: "#C47750", role: "[Application — e.g. clay floor & roof tiles]" },
  { name: "Warm Cream", hex: "#E8D9C5", role: "[Application — e.g. walls, ceilings]" },
];

export const materials: Material[] = [
  {
    code: "M-01",
    name: "[Wall finish]",
    category: "Walls",
    finish: "[Finish]",
    application: "[Where it is used]",
    description: "[Material description, supplier and reason for selection.]",
    texture: photos.plaster,
    color: "#E9DFD0",
  },
  {
    code: "M-02",
    name: "[Flooring]",
    category: "Floors",
    finish: "[Finish]",
    application: "[Where it is used]",
    description: "[Material description, supplier and reason for selection.]",
    texture: photos.brick,
    color: "#B4623F",
  },
  {
    code: "M-03",
    name: "[Timber]",
    category: "Joinery",
    finish: "[Finish]",
    application: "[Where it is used]",
    description: "[Material description, supplier and reason for selection.]",
    texture: photos.sideTable,
    color: "#8D5A3B",
  },
  {
    code: "M-04",
    name: "[Upholstery fabric]",
    category: "Soft furnishings",
    finish: "[Finish]",
    application: "[Where it is used]",
    description: "[Material description, supplier and reason for selection.]",
    texture: photos.linen,
    color: "#D9C7AE",
  },
  {
    code: "M-05",
    name: "[Accent material]",
    category: "Accents",
    finish: "[Finish]",
    application: "[Where it is used]",
    description: "[Material description, supplier and reason for selection.]",
    color: "#9AA68C",
  },
  {
    code: "M-06",
    name: "[Metal / hardware]",
    category: "Details",
    finish: "[Finish]",
    application: "[Where it is used]",
    description: "[Material description, supplier and reason for selection.]",
    texture: photos.pendantBrass,
    color: "#D6A046",
  },
];

export const furnitureAndLighting = [
  { ...photos.chairOchre, caption: "[Furniture piece] — [maker]" },
  { ...photos.pendantBrass, caption: "[Light fitting] — [maker]" },
  { ...photos.sofaGreen, caption: "[Furniture piece] — [maker]" },
  { ...photos.sideTable, caption: "[Furniture piece] — [maker]" },
  { ...photos.pendantSimple, caption: "[Light fitting] — [maker]" },
  { ...photos.chairWood, caption: "[Furniture piece] — [maker]" },
  { ...photos.nook, caption: "[Furniture piece] — [maker]" },
];
