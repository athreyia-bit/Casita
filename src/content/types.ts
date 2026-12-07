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
  /** Marks temporary stock imagery so it can be found and swapped */
  placeholder?: boolean;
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

export type Material = {
  code: string;
  name: string;
  category: string;
  finish: string;
  application: string;
  description: string;
  /** Either a photo texture or a flat colour fallback */
  texture?: Media;
  color: string;
};

export type DiagramGroup = {
  id: string;
  label: string;
  title: string;
  description: string;
  items: Media[];
};

export type Space = { id: string; name: string; zone: string };
/** 2 = essential/direct, 1 = desirable/nearby, 0 = neutral, -1 = separate */
export type Adjacency = { a: string; b: string; weight: 2 | 1 | 0 | -1 };

export type Render = Media & {
  category: string;
  title: string;
  /** "hero" renders get full-bleed treatment */
  emphasis?: "hero" | "large" | "standard";
};
