import type { Media } from "./types";

/**
 * THE INSPIRATION — Encanto, the Madrigal family and the Casita.
 *
 * Homepage section (Chapter I): a house full of stories, the six
 * characters and the "Family Madrigal" clip. All copy below is the
 * designer's own.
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
  /** What the character represents (the designer's interpretation) */
  represents: string;
  /** How that burden shaped the interior design */
  inspired: string;
  /** Door / accent colour for this character, from the CASITA palette */
  color: string;
  portrait: FilmStill;
};

export const encantoIntro = {
  eyebrow: "The Foundation · The inspiration",
  title: "A house full of stories.",
  lead: "My project takes its conceptual inspiration from Disney's Encanto and the Madrigal family.",
  body: [
    "At the centre of the film is Casita, a magical house that is much more than a physical shelter. It is alive, responsive and deeply connected to the people who inhabit it.",
    "Behind the colourful celebrations and extraordinary gifts, every member of the Madrigal family carries their own expectations, emotional struggles and unspoken pressures.",
    "Although they live together, these individual burdens gradually create distance between them. The family struggles to communicate, understand one another and acknowledge what each person is going through.",
    "It is ultimately through Casita, the place that holds their shared memories and experiences, that the family finds its way back to one another.",
  ],
  foundation:
    "This became the foundation of my project: creating a space where families can reconnect, understand one another and heal together.",
  /** The designer's own images for the collage (public/images/encanto/), in order of size on the page */
  stills: [
    {
      slot: "Film still — the Madrigal Casita, exterior",
      note: "the Casita",
      image: { src: "/images/encanto/casita-exterior.jpg", alt: "The Madrigal Casita in Encanto: a tiled, balconied house covered in bougainvillea, with a tower, palms and misty green hills behind", width: 1600, height: 796 },
    },
    {
      slot: "Film still — the family's doors",
      note: "a door for every member",
      image: { src: "/images/encanto/arched-door.jpg", alt: "A painted arched teal doorway framed by pink bougainvillea, with stone steps and terracotta brick walls", width: 800, height: 600 },
    },
    {
      slot: "Film still — the courtyard & greenery",
      note: "the courtyard",
      image: { src: "/images/encanto/courtyard.jpg", alt: "The Casita's inner courtyard in Encanto: timber balconies with hanging plants under tiled roofs, and the ivy-covered tower above", width: 736, height: 414 },
    },
    {
      slot: "Film still — the living house & moving tiles",
      note: "a house that is alive",
      image: { src: "/images/encanto/tiled-courtyard.jpg", alt: "Mirabel dancing on the circular tiled floor of the Casita courtyard in Encanto, under a colonnade of arches", width: 736, height: 401 },
    },
  ] satisfies FilmStill[],
};

export const characters: Character[] = [
  {
    id: "abuela",
    name: "Abuela Alma",
    title: "The weight of expectations",
    represents: "Generational pressure, responsibility and the desire to hold a family together.",
    inspired: "Her influence inspired The Nest, a space for family discussions, reflection and understanding.",
    color: "#722F3E",
    portrait: {
      slot: "Portrait — Abuela Alma",
      note: "Abuela Alma",
      image: { src: "/images/encanto/abuela.jpg", alt: "Abuela Alma Madrigal in Encanto, in a long magenta dress embroidered with butterflies, holding a lit candle", width: 736, height: 1177, position: "object-top" },
    },
  },
  {
    id: "bruno",
    name: "Bruno",
    title: "The misunderstood individual",
    represents: "Isolation, misunderstanding and the emotional burden of being perceived differently.",
    inspired: "His association with sand and visions inspired the tactile sand experience within The Dune.",
    color: "#68734B",
    portrait: {
      slot: "Portrait — Bruno",
      note: "Bruno",
      image: { src: "/images/encanto/bruno.jpg", alt: "Bruno Madrigal in Encanto, in a green woven poncho, holding a rat in his hand", width: 182, height: 472, position: "object-top" },
    },
  },
  {
    id: "luisa",
    name: "Luisa",
    title: "The pressure to be strong",
    represents: "The expectation to carry everyone's responsibilities while hiding personal exhaustion.",
    inspired: "Her story inspired the physical and emotional release aspects of The Dune.",
    color: "#C47750",
    portrait: {
      slot: "Portrait — Luisa",
      note: "Luisa",
      image: { src: "/images/encanto/luisa.jpg", alt: "Luisa Madrigal in Encanto, in a white blouse and blue skirt, flexing her arm", width: 159, height: 317, position: "object-top" },
    },
  },
  {
    id: "isabela",
    name: "Isabela",
    title: "The pressure of perfection",
    represents: "The burden of always appearing perfect and meeting expectations.",
    inspired: "Her story inspired Blooming Valley, where families can nurture plants and embrace growth without the pressure of perfection.",
    color: "#C98A7A",
    portrait: {
      slot: "Portrait — Isabela",
      note: "Isabela",
      image: { src: "/images/encanto/isabela.jpg", alt: "Isabela Madrigal in Encanto, dancing in a lilac dress embroidered with flowers", width: 237, height: 421, position: "object-top" },
    },
  },
  {
    id: "dolores",
    name: "Dolores",
    title: "The burden of hearing everything",
    represents: "Emotional sensitivity and the experience of constantly absorbing the worries and conversations around her.",
    inspired: "Her gift inspired the sound-based sensory experience within The Dune.",
    color: "#8F9773",
    portrait: {
      slot: "Portrait — Dolores",
      note: "Dolores",
      image: { src: "/images/encanto/dolores.jpg", alt: "Dolores Madrigal in Encanto, in a red skirt with a red bow in her hair, a hand raised to her ear", width: 250, height: 417, position: "object-top" },
    },
  },
  {
    id: "julieta",
    name: "Julieta",
    title: "Healing through care",
    represents: "Nurturing, comfort and the healing power of food.",
    inspired: "Her story inspired The Hearth, where families can cook and share meals together.",
    color: "#B5843C",
    portrait: {
      slot: "Portrait — Julieta",
      note: "Julieta",
      image: { src: "/images/encanto/julieta.jpg", alt: "Julieta Madrigal from Encanto in a teal apron with herbs in its pockets, grinding herbs with a mortar and pestle", width: 554, height: 1600, position: "object-top" },
    },
  },
];

export const charactersIntro = {
  eyebrow: "Six characters",
  title: "One family, different burdens.",
  body: "Six members of the Madrigal family inspired this project. Hover over or tap a portrait to read the burden each one carries, and the space it shaped in Casita.",
  note: "These are my design interpretations of the characters, not claims that the film identifies any of them with a psychological condition.",
};

export const heartOfFamily = {
  eyebrow: "The heart of the family",
  title: "The Casita.",
  body: [
    "Casita is more than a building. It is a shared environment that responds to the family, holds their memories and becomes the centre of their everyday lives.",
    "The family eventually reconnects through the shared experience of rebuilding their home. This is the idea behind my project name.",
    "I want my family healing centre to work in a similar way: rather than making families feel as though they are entering a conventional therapy facility, the environment should feel like a home.",
  ],
  statement: "The house becomes the medium through which healing happens.",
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

/** "A family, in all its colours": the official YouTube clip, first 77 seconds only */
export const familyClip = {
  eyebrow: "The Foundation · The family",
  title: "A family, in all its colours.",
  body: "Before understanding the spaces, it helps to understand the family that inspired them. The Madrigals are a reminder that every family holds different personalities, expectations, responsibilities and stories beneath one roof.",
  /** Official upload on YouTube (DisneyMusicVEVO) */
  videoId: "Yp5nPGWWMh4",
  song: "The Family Madrigal",
  start: 0,
  /** Seconds: playback stops at 01:17 */
  end: 77,
  caption: "“The Family Madrigal” — from Disney's Encanto (2021) · 00:00–01:17",
  note: "press play to meet the Madrigals",
};
