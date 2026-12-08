import type { Media } from "./types";

/**
 * THE INSPIRATION — Encanto, the Madrigal family and the Casita.
 *
 * Homepage section (Chapter I) that explains the emotional and conceptual
 * foundation of CASITA. All copy below is the designer's own.
 *
 * FILM STILLS: every `image` is left empty on purpose. Add your own
 * Encanto stills to /public/images/encanto/ and set, for example:
 *   image: { src: "/images/encanto/abuela.jpg", alt: "Abuela Alma Madrigal", width: 800, height: 1000 }
 * Until an image is set, an illustrated stand-in is shown in its place.
 */

/** A place on the page for one film still. */
export type FilmStill = {
  /** What belongs here — shown on the stand-in until the image is added */
  slot: string;
  /** Handwritten caption under the print */
  note: string;
  image?: Media;
};

export type Character = {
  id: string;
  name: string;
  /** The burden, as a short title */
  title: string;
  body: string[];
  represents: string;
  /** Door / accent colour for this character, from the CASITA palette */
  color: string;
  portrait: FilmStill;
};

export const encantoIntro = {
  eyebrow: "The Foundation · The inspiration",
  title: "A house full of stories.",
  lead: "My project takes its conceptual inspiration from Disney's Encanto and the Madrigal family.",
  body: [
    "At the centre of the story is a magical house, Casita, which is more than just a physical shelter. It is alive, responsive and deeply connected to the people who inhabit it.",
    "Behind the colourful celebrations, extraordinary gifts and seemingly perfect family lies a much more complicated reality. Every member of the Madrigal family carries their own expectations, emotional struggles and unspoken pressures.",
    "Despite living together, the family gradually becomes disconnected from one another. The house, however, remains the one place that holds their shared memories, experiences and relationships.",
    "It is through the Casita that the family eventually finds its way back to one another.",
  ],
  foundation:
    "This became the foundation of my project: a space where families can reconnect, communicate and heal through shared experiences rather than conventional clinical interactions.",
  stills: {
    house: { slot: "Film still — the Madrigal house", note: "the Casita — a house that is alive" },
    family: { slot: "Film still — the Madrigal family", note: "the Madrigals" },
    courtyard: { slot: "Film still — the courtyard & flowers", note: "colour, flowers, celebration" },
  } satisfies Record<string, FilmStill>,
};

export const characters: Character[] = [
  {
    id: "abuela",
    name: "Abuela",
    title: "The weight of expectations",
    body: [
      "Abuela carries the responsibility of protecting her family, preserving its legacy and ensuring that every generation lives up to the expectations built around the family's miracle.",
      "Her desire to keep everyone together gradually becomes an overwhelming need to keep everything perfect.",
    ],
    represents: "Generational expectations, control and the pressure of holding a family together.",
    color: "#722F3E",
    portrait: { slot: "Portrait — Abuela", note: "Abuela" },
  },
  {
    id: "bruno",
    name: "Bruno",
    title: "The burden of being misunderstood",
    body: [
      "Bruno is isolated because others fear his visions. He becomes the family member nobody wants to talk about, despite his desire to belong.",
      "His story reflects the emotional consequences of being misunderstood, excluded and unheard.",
    ],
    represents: "Isolation, judgement and the need for acceptance.",
    color: "#68734B",
    portrait: { slot: "Portrait — Bruno", note: "Bruno" },
  },
  {
    id: "luisa",
    name: "Luisa",
    title: "The one who carries everything",
    body: [
      "Luisa feels responsible for carrying the weight of everyone else's problems. She is expected to be strong at all times and struggles to acknowledge her own exhaustion.",
    ],
    represents: "Over-responsibility, emotional exhaustion and the inability to ask for help.",
    color: "#C47750",
    portrait: { slot: "Portrait — Luisa", note: "Luisa" },
  },
  {
    id: "isabela",
    name: "Isabela",
    title: "The pressure to be perfect",
    body: [
      "Isabela is expected to be flawless. Her outward perfection hides the pressure of constantly meeting other people's expectations rather than discovering who she wants to be.",
    ],
    represents: "Perfectionism, suppressed individuality and the need for self-expression.",
    color: "#C98A7A",
    portrait: { slot: "Portrait — Isabela", note: "Isabela" },
  },
  {
    id: "dolores",
    name: "Dolores",
    title: "The one who hears everything",
    body: [
      "Dolores hears everything around her but does not always have the freedom to express what she knows.",
      "Her sensitivity and constant awareness of everyone else's conversations create a different kind of emotional burden.",
    ],
    represents: "Emotional restraint, overstimulation and the need for personal space and privacy.",
    color: "#8F9773",
    portrait: { slot: "Portrait — Dolores", note: "Dolores" },
  },
  {
    id: "julieta",
    name: "Julieta",
    title: "The constant caregiver",
    body: [
      "Julieta is the family's healer, always using her gift to care for others.",
      "Her character can be interpreted as representing the emotional demands placed on people who continuously take care of everyone around them.",
    ],
    represents: "Caregiver fatigue, nurturing and the importance of receiving care too.",
    color: "#B5843C",
    portrait: { slot: "Portrait — Julieta", note: "Julieta" },
  },
];

export const charactersIntro = {
  eyebrow: "Six characters",
  title: "One family, different burdens.",
  body: "Six members of the Madrigal family inspired this project. Hover over or tap a portrait to read the burden each one carries.",
};

export const underlyingProblem = {
  eyebrow: "The underlying problem",
  title: "A family under one roof, but not together.",
  body: [
    "Although the Madrigals share a home, each member experiences their own individual pressures.",
    "The family's focus on expectations, responsibilities and maintaining an image of perfection gradually prevents honest communication.",
    "Different generations experience different struggles, yet their emotional needs remain interconnected.",
    "The problem is not that the family does not love one another. It is that they struggle to understand, acknowledge and communicate what each person is going through.",
  ],
  connection: "This is the connection to my family healing project.",
  statement: "Living together does not always mean feeling connected.",
  still: { slot: "Film still — the Madrigal family together", note: "together, and apart" } satisfies FilmStill,
};

export const heartOfFamily = {
  eyebrow: "The heart of the family",
  title: "The Casita.",
  body: [
    "Casita is more than a building. It is a shared environment that responds to the family, holds their memories and becomes the centre of their everyday lives.",
    "The family eventually reconnects through the shared experience of rebuilding their home. This is the idea behind my project name.",
    "I want my family healing centre to work in a similar way: rather than making families feel as though they are entering a conventional therapy facility, the environment should feel like a home.",
  ],
  activitiesLead: "A place where family members can:",
  activities: [
    "Cook together.",
    "Create together.",
    "Play together.",
    "Dance together.",
    "Talk and reconnect.",
    "Discover one another outside their usual family roles.",
  ],
  statement: "The house becomes the medium through which healing happens.",
  stills: [
    { slot: "Film still — the Casita courtyard", note: "the courtyard" },
    { slot: "Film still — the doors & colourful tiles", note: "doors & tiles" },
    { slot: "Film still — rebuilding the Casita", note: "rebuilding, together" },
  ] satisfies FilmStill[],
};

export const designConcept = {
  eyebrow: "My design concept",
  title: "From Encanto to CASITA.",
  body: [
    "Inspired by the Madrigal family's journey, Casita is envisioned as a workshop-based family healing centre.",
    "Instead of relying entirely on conventional therapy rooms and formal conversations, the project uses shared activities and experiential spaces to encourage communication and connection.",
    "The intention is to allow families to engage in activities they enjoy, creating opportunities for expression, understanding and reconnection.",
    "The architectural environment is designed to feel welcoming, playful, domestic and emotionally supportive.",
  ],
  qualities: ["Welcoming", "Playful", "Domestic", "Emotionally supportive"],
  /** "Instead of … / CASITA …" pairs, each taken from the text above */
  translation: [
    {
      from: "Conventional therapy rooms and formal conversations",
      to: "Shared activities and experiential spaces that encourage communication and connection",
    },
    {
      from: "Entering a conventional therapy facility",
      to: "An environment that feels like a home",
    },
    {
      from: "Recreating the movie's magical house literally",
      to: "Translating its emotional meaning into a real, functional healing environment",
    },
  ],
  closing:
    "The concept is not about recreating the movie's magical house literally. It is about translating its emotional meaning into a real, functional healing environment.",
};

export const storyRooms = {
  eyebrow: "Character-inspired rooms",
  title: "Every room holds a story.",
  body: [
    "The six characters became more than narrative inspiration. Their individual emotional experiences informed the development of my spatial concept.",
    "I have translated their personalities, emotional needs and struggles into different spaces within Casita. Each room has its own identity, atmosphere and experiential purpose.",
    "The following section of my portfolio will explore how each character influenced the design of these individual spaces.",
  ],
  closing: "Different stories. Different struggles. One house that brings everyone together.",
};
