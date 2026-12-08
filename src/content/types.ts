/**
 * Shared content types. Every page reads from typed data files in
 * /src/content, so adding a case study, render or diagram means adding
 * an object to an array — never touching layout code.
 *
 * Copy convention: any text wrapped in [square brackets] is rendered as
 * clearly-marked placeholder copy (see <Rich />). Replace it with real
 * project text and the styling disappears automatically.
 */

export type Media = {
  /** Local path (e.g. "/images/renders/living.jpg") or remote URL */
  src: string;
  alt: string;
  caption?: string;
  /** Intrinsic size; used for aspect ratio when known */
  width?: number;
  height?: number;
  /** Marks a slot whose image has not been supplied yet (an empty, labelled stand-in) */
  placeholder?: boolean;
  /**
   * The image is the designer's own, but only as a low-resolution crop of
   * the A3 sheet: the original photograph or drawing is still to come.
   */
  pendingOriginal?: boolean;
  /**
   * Optional Tailwind aspect class for the frame this image sits in, used
   * where a page lets an image keep its own proportions (e.g. "aspect-[3/2]").
   */
  frame?: string;
  /** Optional Tailwind object-position class for a cropped image (e.g. "object-top" to keep a face in frame) */
  position?: string;
};

export type NavItem = {
  href: string;
  /** Chapter name, e.g. "The Discovery" */
  label: string;
  number: string;
  /** Roman chapter numeral, e.g. "II" */
  numeral: string;
  /** What the chapter contains, in plain words, e.g. "Case Studies" */
  subtitle: string;
  /** Where the chapter's story starts (defaults to href) */
  anchor?: string;
  /** Short line used in menus and chapter links */
  blurb: string;
  cover: Media;
  /** Image inside the chapter's door on the home page (falls back to cover) */
  doorImage?: Media;
  /** Hidden items stay routable but are left out of the navigation */
  hidden?: boolean;
};

export type TextBlock = {
  title: string;
  body: string;
};

export type CaseStudy = {
  slug: string;
  /** Literature (studied from publications) or live (visited in person) */
  kind?: "Literature" | "Live";
  title: string;
  /** Short italic tagline under the title */
  subtitle: string;
  location: string;
  typology: string;
  year: string;
  area?: string;
  architect?: string;
  cover: Media;
  intro: string;
  background: string;
  objectives: string[];
  existingConditions: string;
  spatialAnalysis: string;
  observations: string[];
  takeaways: string[];
  gallery: Media[];
  diagrams: Media[];
  /** Name shown for the study, e.g. "Literature Study 1" (falls back to "<kind> case study") */
  label?: string;
  /** Per-study names for the page's eight sections (falls back to the defaults) */
  headings?: Partial<Record<CaseStudySection, string>>;
  /** Fact file shown in the hero (falls back to location / typology / year / area / design) */
  facts?: [string, string][];
  /** The original presentation sheet, shown full size at the end of the page */
  sheet?: Media;
  /** Where the written information comes from */
  sources?: { label: string; href: string }[];
};

export type CaseStudySection =
  | "introduction"
  | "background"
  | "objectives"
  | "existing"
  | "analysis"
  | "observations"
  | "takeaways"
  | "documentation";

export type MoodItem = Media & {
  /** Controls the tile's footprint in the collage */
  size: "sm" | "md" | "lg" | "tall" | "wide";
  tags: string[];
};

export type Swatch = {
  name: string;
  hex: string;
  role: string;
};

/** One physical sample on the material board */
export type MaterialSample = {
  code: string;
  name: string;
  /** One of the eight material groups, e.g. "Wall finishes" */
  category: string;
  /** Where it is intended to be used — taken from the material brief */
  application: string;
  description: string;
  texture: Media;
  /** How the sample is cut on the board */
  shape: "chip" | "slab" | "tile" | "plank" | "brick" | "disc" | "rooftile" | "fabric";
  /** Base colour under the texture (also the fallback while it loads) */
  color: string;
  /** Optional colour wash over the texture, e.g. to show a tinted plaster */
  tint?: string;
};

export type DiagramGroup = {
  id: string;
  label: string;
  title: string;
  description: string;
  items: Media[];
  /**
   * "sheets" (default): one drawing at a time, with thumbnails to switch.
   * "compare": every drawing shown together, stacked and labelled with its
   * caption (e.g. ground floor above first floor).
   * "floors": one drawing at a time, switched with a labelled selector
   * (e.g. Ground Floor Plan / First Floor Plan) using each caption.
   */
  layout?: "sheets" | "compare" | "floors";
};

/** One space in the adjacency matrix, keyed by its letter on the sheet. */
export type MatrixRoom = { code: string; name: string; floor: "GF" | "FF" };
/** The four relationship types used on the sheet. */
export type MatrixRelation = "essential" | "desirable" | "neutral" | "apart";

/** The adjacency matrix exactly as drawn on the student's sheet. */
export type AdjacencyMatrixData = {
  /** Floors in sheet order, with the letter range each one covers. */
  floors: { id: "GF" | "FF"; label: string; range: string }[];
  /** Rooms in the sheet's row and column order (A, B, C …). */
  rooms: MatrixRoom[];
  /**
   * Every non-neutral pair, keyed by the two letters in sheet order
   * ("AB", not "BA"). Any pair not listed is neutral.
   */
  relations: Record<string, Exclude<MatrixRelation, "neutral">>;
  /** Legend wording, word for word from the sheet. */
  legend: Record<MatrixRelation, string>;
  /** Design notes, word for word from the sheet. */
  notes: string[];
  /** Planning note printed along the foot of the sheet. */
  footnote: string;
};

export type Render = Media & {
  category: string;
  title: string;
  /** "hero" renders get full-bleed treatment */
  emphasis?: "hero" | "large" | "standard";
};
