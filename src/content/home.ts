import { photos } from "./media";
import type { Media, TextBlock } from "./types";

/**
 * HOME PAGE CONTENT
 * Text in [brackets] is placeholder copy and is styled as such on the
 * site. Everything outside brackets is drawn from the project brief.
 */

export const hero = {
  kicker: "Interior Design Thesis · Family Retreat & Workshop Centre",
  statement:
    "A house that holds a family — and helps it find its way back to one another.",
  image: photos.livingWarm,
  secondary: photos.consoleArch,
};

export const problem: TextBlock & { emphasis: string; points: string[]; image: Media } = {
  title: "Therapy has a room problem.",
  /** The one word of the title set in italic */
  emphasis: "room",
  body: "Family therapy is usually delivered the way individual therapy is: one counsellor, one room, chairs facing each other. The setting is clinical, formal and built for adults who are able to talk. Children, teenagers and grandparents are expected to fit into a format that was never designed around them.",
  points: [
    "Conventional settings are designed for one-on-one conversation, not for a whole family.",
    "Clinical interiors can make the idea of seeking help feel heavier than it needs to be.",
    "Different age groups engage, express and recover in very different ways.",
  ],
  image: photos.therapyRoom,
};

export const solution: TextBlock & { image: Media } = {
  title: "Healing that happens in a home.",
  body: "CASITA reimagines the family therapy centre as a retreat and workshop space: approachable, interactive and inclusive of every age. Families do not sit and wait to be treated — they cook, make, play, talk and rest together, in rooms designed to make reconnection feel natural.",
  image: photos.dining,
};

export const philosophy = {
  quote:
    "The building should feel like a welcoming home rather than a clinical therapy centre.",
  attribution: "Design intent",
  pillars: [
    {
      n: "i",
      title: "Belonging",
      body: "Spaces that say you are expected here — thresholds, alcoves and a shared heart.",
    },
    {
      n: "ii",
      title: "Participation",
      body: "Activity before conversation: workshops, play and making as a way into dialogue.",
    },
    {
      n: "iii",
      title: "Inclusivity",
      body: "Rooms scaled and paced for children, adolescents, adults and elders alike.",
    },
    {
      n: "iv",
      title: "Togetherness",
      body: "Moments of retreat and moments of gathering, arranged around one another.",
    },
  ],
};

export const healingConcept = {
  title: "Family healing, together.",
  body: "In CASITA the family is the client. Every space is planned so that members can reconnect, communicate, take part in shared activities and work through emotional challenges side by side — rather than one at a time behind a closed door.",
  steps: [
    {
      label: "Arrive",
      intro: "Every journey begins with feeling at home.",
      body: "Families are welcomed into a warm, home-like environment that eases the transition away from everyday routines. Through an initial consultation and understanding of their needs, each family begins a journey shaped around their interests, comfort and shared experiences.",
    },
    {
      label: "Engage",
      intro: "Connection begins when we do things together.",
      body: "Families explore a range of shared workshops, from cooking and gardening to pottery, games and movement. These activities create opportunities for natural interaction, collaboration and discovering new ways to enjoy one another's company.",
    },
    {
      label: "Express",
      intro: "Every voice deserves a space to be heard.",
      body: "Through creative expression, guided conversations and facilitated therapeutic experiences, family members are encouraged to share thoughts, explore emotions and understand one another. The environment supports communication without the pressure of a conventional clinical setting.",
    },
    {
      label: "Reconnect",
      intro: "Taking a little more of each other home.",
      body: "Families come together through moments of reflection, relaxation and shared experiences. The journey concludes with an opportunity to recognise their progress, strengthen their connections and carry the spirit of togetherness into their everyday lives.",
    },
  ],
  image: photos.familyPlay,
};

/** Research & data collection — all placeholders until findings are added */
export const research = {
  title: "Listening before drawing.",
  intro:
    "An exploration of family healing environments through literature, precedent studies and first-hand observation, informing a more experiential approach to therapeutic interior spaces.",
  methods: [
    {
      name: "Literature Review",
      detail: "Review of two literature sources exploring therapeutic environments, family wellbeing and the relationship between interior spaces and human behaviour.",
    },
    {
      name: "Literature Case Studies",
      detail: "Analysis of two precedent projects to understand their spatial organisation, design strategies, user experiences and approaches to healing environments.",
    },
    {
      name: "Live Case Study",
      detail: "A first-hand visit to an existing project to understand its spatial qualities, architectural elements and relationship between users and the built environment.",
    },
    {
      name: "Spatial Observation",
      detail: "On-site observation of spatial planning, circulation, materiality, ambience and functional relationships to identify relevant design considerations.",
    },
  ],
  /** Counts of the research actually carried out — no surveys or interviews were conducted */
  figures: [
    { value: "02", label: "Literature sources" },
    { value: "02", label: "Literature case studies" },
    { value: "01", label: "Live case study" },
  ],
};

export const userGroups = [
  {
    name: "Children",
    age: "4–12 years",
    needs: "[Needs, behaviours and spatial requirements]",
    image: photos.userChild,
  },
  {
    name: "Adolescents",
    age: "13–18 years",
    needs: "[Needs, behaviours and spatial requirements]",
    image: photos.userTeen,
  },
  {
    name: "Parents & Adults",
    age: "19–59 years",
    needs: "[Needs, behaviours and spatial requirements]",
    image: photos.userAdult,
  },
  {
    name: "Elders",
    age: "60+ years",
    needs: "[Needs, behaviours and spatial requirements]",
    image: photos.userElder,
  },
  {
    name: "Facilitators & Staff",
    age: "Adults, 21+",
    needs: "[Needs, behaviours and spatial requirements]",
    image: photos.userFacilitator,
  },
];

export const insights = [
  "Healing environments should feel welcoming, not clinical.",
  "Shared experiences can create opportunities for connection.",
  "Every generation deserves a space that understands its needs.",
  "Comfort, choice and sensory experiences shape how people engage with space.",
];

export const values = ["Family", "Belonging", "Memory", "Togetherness", "Home", "Healing"];

/* ──────────────────────────────────────────────────────────────
   CHAPTER I — THE FOUNDATION (storybook sections)
   ────────────────────────────────────────────────────────────── */

/** "The Story Behind CASITA": the problem and the solution, side by side */
export const story = {
  title: "The story behind CASITA",
  intro:
    "Every house in a storybook begins with a family that needs it. This one begins with a question: what if family therapy felt less like an appointment, and more like coming home?",
  problemCaption: "Conventional one-on-one clinical therapy room — formal, individualised and structured around therapist-led conversation.",
  solutionCaption: "A retreat where families make, play and talk together",
  solutionPoints: [
    "Approachable: a home, not an institution.",
    "Workshop-based: activity first, conversation follows.",
    "For every generation, at the same time.",
  ],
};

/** "Understanding the Family": the research journal. Placeholders until filled in. */
export const problemIdentification = {
  title: "Problem identification",
  intro: "[State the problem in your own words: what stops families from seeking or continuing therapy together?]",
  points: [
    "[Barrier to connection 01 — from your research]",
    "[Barrier to connection 02 — from your research]",
    "[Barrier to connection 03 — from your research]",
  ],
  image: photos.workspace,
  sketchNote: "[margin note — a first thought]",
};

export const userAnalysis = {
  title: "User analysis",
  intro:
    "CASITA is designed for every generation of a family at once — and for the people who guide them. [Add your user analysis summary here.]",
};

/**
 * "The Inspiration": the scrapbook collage. Swap any image for your own
 * references; `note` is the handwritten caption beside it.
 */
export const inspiration = {
  title: "The inspiration",
  intro:
    "Colombian colonial architecture, the idea of a house that is alive and part of the family, the plants of the courtyard and the honest materials of the region.",
  street: { ...photos.cartagena, caption: "Colonial street, Cartagena — timber balconies & bougainvillea (placeholder photo)" },
  materials: [
    { media: photos.plaster, note: "lime plaster" },
    { media: photos.brick, note: "fired clay" },
    { media: photos.linen, note: "woven linen" },
  ],
  candle: photos.candle,
  concepts: [
    "a house that is part of the family",
    "doors that open onto each person",
    "a courtyard at the heart",
  ],
  references: ["[Your reference image — Colombian colonial]", "[Your reference image — Encanto concept]"],
};

/** "Enter CASITA": the approach to the building and the 3D model placeholder */
export const enterCasita = {
  title: "Enter CASITA",
  intro: "Walk up the path, through the arched door, and into the house. The full 3D model lives in Chapter V.",
  modelTitle: "SketchUp model",
  modelNote: "[Interactive SketchUp / 3D model — to be added. Replace this panel with the model embed or a walkthrough video.]",
};
