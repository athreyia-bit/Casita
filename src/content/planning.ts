import { diagram } from "./media";
import type { Adjacency, DiagramGroup, Media, Space } from "./types";

/**
 * ZONING, ADJACENCY & PLANS
 * Each group becomes a tab in the diagram viewer. Replace the SVG
 * placeholders in /public/diagrams with exported drawings (PNG/JPG/SVG).
 */

export const planningIntro = {
  title: "Planning the shape of togetherness.",
  body: "[Explain the planning strategy: how the brief became a programme, how zones were grouped, and how families move between gathering and retreat.]",
};

export const diagramGroups: DiagramGroup[] = [
  {
    id: "zoning",
    label: "Functional Zoning",
    title: "Zoning",
    description: "[Describe the functional zones — public, shared, private and service — and why they sit where they do.]",
    items: [
      diagram("zoning.svg", "Functional zoning diagram", "Functional zoning — ground level"),
      diagram("zoning-upper.svg", "Functional zoning diagram, upper level", "Functional zoning — upper level"),
    ],
  },
  {
    id: "bubble",
    label: "Bubble Diagram",
    title: "Bubble diagram",
    description: "[Describe the relative size and grouping of spaces.]",
    items: [diagram("bubble.svg", "Bubble diagram of spaces", "Bubble diagram")],
  },
  {
    id: "adjacency",
    label: "Adjacency",
    title: "Adjacency",
    description: "[Describe which spaces must touch, which should be near and which must be kept apart.]",
    items: [
      diagram("adjacency-matrix.svg", "Adjacency matrix", "Adjacency matrix"),
      diagram("adjacency-web.svg", "Adjacency web diagram", "Adjacency web"),
    ],
  },
  {
    id: "circulation",
    label: "Circulation",
    title: "Circulation",
    description: "[Describe family, staff and service movement routes.]",
    items: [diagram("circulation.svg", "Circulation diagram", "Circulation — families, staff, service")],
  },
  {
    id: "relationships",
    label: "Spatial Relationships",
    title: "Spatial relationships",
    description: "[Describe visual and physical connections between spaces.]",
    items: [diagram("spatial-relationships.svg", "Spatial relationship diagram", "Spatial relationships")],
  },
];

/**
 * Interactive adjacency matrix. Rename the spaces, then set weights:
 * 2 essential · 1 desirable · 0 neutral · -1 keep apart.
 */
export const spaces: Space[] = [
  { id: "a", name: "[Space A]", zone: "Public" },
  { id: "b", name: "[Space B]", zone: "Public" },
  { id: "c", name: "[Space C]", zone: "Shared" },
  { id: "d", name: "[Space D]", zone: "Shared" },
  { id: "e", name: "[Space E]", zone: "Shared" },
  { id: "f", name: "[Space F]", zone: "Private" },
  { id: "g", name: "[Space G]", zone: "Private" },
  { id: "h", name: "[Space H]", zone: "Service" },
];

export const adjacencies: Adjacency[] = [
  { a: "a", b: "b", weight: 2 },
  { a: "a", b: "c", weight: 1 },
  { a: "b", b: "c", weight: 2 },
  { a: "c", b: "d", weight: 2 },
  { a: "c", b: "e", weight: 1 },
  { a: "d", b: "e", weight: 2 },
  { a: "e", b: "f", weight: 1 },
  { a: "f", b: "g", weight: 2 },
  { a: "a", b: "g", weight: -1 },
  { a: "h", b: "c", weight: 1 },
  { a: "h", b: "f", weight: -1 },
];

export const zoneColors: Record<string, string> = {
  Public: "#B4623F",
  Shared: "#D6A046",
  Private: "#9AA68C",
  Service: "#8C7B6B",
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
