import { diagram } from "./media";
import type { AdjacencyMatrixData, DiagramGroup, Media } from "./types";

/**
 * ZONING, ADJACENCY & PLANS
 * Each group becomes a tab in the diagram viewer. The zoning, bubble and
 * adjacency tabs use the student's own drawings (public/diagrams/*.jpg);
 * the plan sets below are still SVG placeholders to replace.
 */

export const planningIntro = {
  title: "Planning the shape of togetherness.",
  body: "[Explain the planning strategy: how the brief became a programme, how zones were grouped, and how families move between gathering and retreat.]",
};

/** The student's own planning drawings, shown exactly as drawn. */
const drawing = (file: string, width: number, height: number, alt: string, caption: string): Media => ({
  src: `/diagrams/${file}`,
  alt,
  caption,
  width,
  height,
});

export const diagramGroups: DiagramGroup[] = [
  {
    id: "zoning",
    label: "Functional Zoning",
    title: "Functional zoning",
    description:
      "The hand-drawn zoning for both floors, the ground floor above and the first floor below. On each floor a long valley runs along the base of the zoning: Blooming Valley on the ground floor and Quiet Valley on the first.",
    items: [
      drawing(
        "functional-zoning.jpg",
        1359,
        1158,
        "Hand-drawn functional zoning of CASITA. Ground floor: Reception, Staff area, Storage, stairs, The Hearth, The Highlands, The Nest, WC, toilets and Blooming Valley. First floor: Maker's Room, The Dune, stairs, Play Den, Dance Hall, WC, toilets and Quiet Valley.",
        "Functional zoning — ground floor (top) and first floor (bottom)",
      ),
    ],
  },
  {
    id: "bubble",
    label: "Bubble Diagram",
    title: "Bubble diagrams",
    description:
      "One bubble diagram per floor. Primary spaces (major areas) and secondary spaces (support areas) are told apart by colour. Thick lines are primary adjacencies (direct and frequent connections); thin lines are secondary adjacencies (nearby or visual connections).",
    layout: "compare",
    items: [
      drawing(
        "bubble-ground-floor.jpg",
        1600,
        800,
        "Ground-floor bubble diagram: Reception at the main entrance, Staff Area, Storage, Stairs, The Hearth, The Highlands, The Nest, WC, Toilets and Blooming Valley, joined by primary and secondary adjacency lines.",
        "Ground Floor",
      ),
      drawing(
        "bubble-first-floor.jpg",
        1600,
        800,
        "First-floor bubble diagram: Service Stairs, WC, Maker's Room, Stairs, The Dune, Play Den, Dance Hall, Toilets and Quiet Valley, joined by primary and secondary adjacency lines.",
        "First Floor",
      ),
    ],
  },
  {
    id: "adjacency",
    label: "Adjacency Matrix",
    title: "Adjacency matrix",
    description:
      "Relationships between eighteen spaces: ten on the ground floor (A–J) and eight on the first floor (K–R), exactly as recorded on the sheet. Hover over or tap a cell to read a relationship, or select a room to trace all of its connections.",
    items: [
      drawing(
        "adjacency-matrix.jpg",
        1600,
        1200,
        "CASITA adjacency matrix for spaces A–R across the ground and first floors, with space key, adjacency legend and design notes.",
        "CASITA adjacency matrix",
      ),
    ],
  },
];

/**
 * ADJACENCY MATRIX — transcribed from the student's sheet
 * (public/diagrams/adjacency-matrix.jpg), which is the source of truth.
 * Every symbol was read from the image cell by cell and cross-checked
 * against the sheet's design notes. Change it only if the sheet changes.
 */
export const adjacencyMatrix: AdjacencyMatrixData = {
  floors: [
    { id: "GF", label: "Ground floor", range: "A–J" },
    { id: "FF", label: "First floor", range: "K–R" },
  ],
  rooms: [
    { code: "A", name: "Reception", floor: "GF" },
    { code: "B", name: "Staff area", floor: "GF" },
    { code: "C", name: "Storage", floor: "GF" },
    { code: "D", name: "The Hearth", floor: "GF" },
    { code: "E", name: "The Nest", floor: "GF" },
    { code: "F", name: "The Highlands", floor: "GF" },
    { code: "G", name: "Blooming Valley", floor: "GF" },
    { code: "H", name: "Ground-floor WC", floor: "GF" },
    { code: "I", name: "West stair · GF", floor: "GF" },
    { code: "J", name: "Central stair · GF", floor: "GF" },
    { code: "K", name: "Makers Room", floor: "FF" },
    { code: "L", name: "The Dune", floor: "FF" },
    { code: "M", name: "Central stair · FF", floor: "FF" },
    { code: "N", name: "Play Den", floor: "FF" },
    { code: "O", name: "Dance Hall", floor: "FF" },
    { code: "P", name: "Quiet Valley", floor: "FF" },
    { code: "Q", name: "First-floor WC", floor: "FF" },
    { code: "R", name: "West stair · FF", floor: "FF" },
  ],
  // 17 essential · 36 desirable · 4 keep apart; the other 96 of the 153 pairs are neutral.
  relations: {
    AB: "essential", AE: "desirable", AF: "desirable", AG: "desirable", AH: "desirable", AJ: "desirable",
    BC: "essential", BD: "apart", BG: "apart", BH: "desirable", BJ: "desirable",
    CD: "desirable", CJ: "desirable",
    DE: "essential", DF: "desirable", DG: "essential", DH: "desirable", DJ: "desirable",
    EF: "essential", EG: "essential", EH: "desirable", EI: "desirable", EJ: "desirable",
    FG: "essential", FH: "desirable", FI: "essential", FJ: "desirable",
    GH: "desirable", GI: "desirable", GJ: "desirable",
    HI: "desirable", HJ: "desirable",
    IJ: "desirable", IR: "essential",
    JM: "essential",
    KL: "desirable", KM: "essential", KN: "desirable", KP: "desirable",
    LM: "essential", LN: "apart", LO: "apart", LP: "desirable", LQ: "desirable",
    MN: "desirable", MO: "desirable", MP: "essential", MQ: "desirable",
    NO: "essential", NP: "essential", NQ: "desirable", NR: "desirable",
    OP: "essential", OQ: "desirable",
    PQ: "desirable", PR: "essential",
    QR: "desirable",
  },
  legend: {
    essential: "Essential — direct adjacency / connection",
    desirable: "Desirable — close proximity is beneficial",
    neutral: "Neutral — no specific relationship",
    apart: "Keep apart — conflicting use / sensory needs",
  },
  notes: [
    "Reception connects to staff support and family spaces.",
    "The Nest, Hearth, Highlands and Blooming Valley form the ground-floor social core.",
    "Staff area is separated from the busy Hearth and public garden edge.",
    "The Dune is kept apart from Play Den and Dance Hall to protect its sensory-calm function.",
    "Stair pairs are essential vertical connections between the two floors.",
    "Blank cells mean neutral, not prohibited adjacency.",
  ],
  footnote:
    "Planning note: Ratings are design recommendations based on the current zoning; verify against final circulation, acoustic and service requirements.",
};

export type PlanSet = { id: string; label: string; drawings: Media[] };

export const plans: PlanSet[] = [
  {
    id: "conceptual",
    label: "Conceptual Layout",
    drawings: [diagram("conceptual-layout.svg", "Conceptual layout", "Conceptual layout")],
  },
  {
    id: "floor",
    label: "Floor Plans",
    drawings: [
      diagram("floor-plan-ground.svg", "Ground floor plan", "Ground floor plan"),
      diagram("floor-plan-first.svg", "First floor plan", "First floor plan"),
    ],
  },
  {
    id: "furniture",
    label: "Furniture Layout",
    drawings: [diagram("furniture-layout.svg", "Furniture layout plan", "Furniture layout")],
  },
  {
    id: "detail",
    label: "Detailed Plans",
    drawings: [
      diagram("detail-plan.svg", "Detailed plan", "Detail plan — [space]"),
      diagram("detail-plan.svg", "Detailed plan", "Detail plan — [space]"),
    ],
  },
  {
    id: "sections",
    label: "Sections",
    drawings: [
      diagram("section-aa.svg", "Section A–A", "Section A–A"),
      diagram("section-bb.svg", "Section B–B", "Section B–B"),
    ],
  },
];
