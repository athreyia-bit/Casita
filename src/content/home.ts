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

/** Research & data collection — page 02 of the research journal */
export const research = {
  title: "Listening before drawing.",
  intro:
    "The research process combined literature review, architectural precedent studies and first-hand spatial observation to understand how interior environments can support family wellbeing and healing.",
  methods: [
    {
      name: "Literature Review",
      detail:
        "Two literature sources reviewed to explore therapeutic environments, family wellbeing, human behaviour and the influence of interior spaces on emotional experiences.",
    },
    {
      name: "Literature Case Studies",
      detail:
        "Two architectural precedents studied. The studies explored spatial organisation, natural elements, materiality, circulation and the creation of supportive, non-institutional environments.",
      list: ["Maggie's Manchester — Foster + Partners", "Compos Mentis — SpaceMatters"],
    },
    {
      name: "Live Case Study",
      detail:
        "AMAHA Clinic, Thannisandra, Bengaluru. A first-hand visit to understand the spatial organisation, interior environment and functional requirements of an existing mental healthcare setting.",
    },
    {
      name: "Spatial Observation",
      detail:
        "On-site observation of the built environment, focusing on spatial planning, circulation, material finishes, lighting, ambience and the relationship between spaces and their users.",
    },
  ] as { name: string; detail: string; list?: string[] }[],
  /** Research scope — the research actually carried out */
  figures: [
    { value: "02", label: "Literature sources" },
    { value: "02", label: "Architectural precedent studies" },
    { value: "01", label: "Live case studies" },
  ],
  notConducted: ["Surveys", "Interviews"],
};

/** The four generations; `needs` opens when a group is hovered or tapped */
export const userGroups = [
  {
    name: "Children",
    age: "4–12 years",
    needs:
      "Children need safe spaces for expression and play: places where feelings can come out through activity, at a scale that feels like their own.",
    image: photos.userChild,
  },
  {
    name: "Adolescents",
    age: "13–18 years",
    needs:
      "Adolescents need opportunities for identity and emotional exploration: room to take part in family life while keeping a space of their own.",
    image: photos.userTeen,
  },
  {
    name: "Parents & Adults",
    age: "19–59 years",
    needs:
      "Adults navigate relationships and family responsibilities: they need settings that let them step out of the role of carer and take part alongside their family.",
    image: photos.userAdult,
  },
  {
    name: "Elders",
    age: "60+ years",
    needs:
      "Elders carry generational expectations and family traditions: they need comfortable, accessible places from which to share those traditions and join in.",
    image: photos.userElder,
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

/** "The Story Behind CASITA": the opening and the problem */
export const story = {
  title: "The story behind CASITA",
  intro:
    "Every house in a storybook begins with a family that needs it. This one begins with a question: what if family therapy felt less like an appointment, and more like coming home?",
  problemCaption: "Conventional one-on-one clinical therapy room — formal, individualised and structured around therapist-led conversation.",
};

/** "Understanding the Family": page 01 of the research journal */
export const problemIdentification = {
  title: "Problem identification",
  subtitle: "Understanding the barriers to family connection.",
  intro:
    "Family therapy is often approached through formal consultations and structured conversations. However, creating an environment where every family member feels comfortable enough to communicate, participate and reconnect remains an important design consideration.",
  points: [
    {
      title: "The formality of traditional therapy environments",
      body: "Clinical settings can feel unfamiliar or intimidating, making it difficult for some families to feel relaxed and open during conversations.",
    },
    {
      title: "Difficulty communicating across generations",
      body: "Different ages, personalities and emotional needs can make it challenging for family members to understand one another and communicate comfortably.",
    },
    {
      title: "Healing limited to conversation",
      body: "Relying primarily on structured discussions may overlook opportunities for families to connect through shared experiences, creative activities and everyday interactions.",
    },
  ],
  opportunity:
    "Can interior spaces encourage family healing beyond the conventional consultation room, using shared activities, familiar domestic settings and sensory experiences to bring people together?",
  image: photos.therapyRoom,
  imageCaption: "the formal consultation room",
  sketchNote: "beyond the consultation room",
};

export const userAnalysis = {
  title: "User analysis",
  intro:
    "CASITA is designed to bring different generations of a family into one shared healing environment. Each age group experiences emotional pressures differently, yet their needs are often interconnected. Children need safe spaces for expression and play, adolescents need opportunities for identity and emotional exploration, adults navigate relationships and family responsibilities, while elders carry generational expectations and family traditions. The centre brings these different perspectives together through shared activities, individual expression and meaningful family interaction.",
};

/* "The Inspiration" (Encanto) lives in src/content/encanto.ts */

/** "Enter CASITA": the approach to the building and the 3D model placeholder */
export const enterCasita = {
  title: "Enter CASITA",
  intro:
    "Walk through the arch and into a home designed around connection, creativity and family. Explore the spaces, discover their relationships and experience Casita in three dimensions.",
  modelTitle: "SketchUp model",
  modelNote: "[Interactive SketchUp / 3D model — to be added. Replace this panel with the model embed or a walkthrough video.]",
};
