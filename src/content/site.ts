import { photos } from "./media";
import type { NavItem } from "./types";

export const project = {
  name: "Casita",
  fullTitle: "CASITA — A Family Retreat & Workshop Centre",
  typology: "Psychology-based Family Retreat / Workshop Centre",
  tagline: "A home where families heal together.",
  // Student details — shown in the home hero; designer also appears in the footer.
  designer: "Athreyi Kalathil Anoop Kumar",
  srn: "R24RB003",
  semester: "05",
  subject: "Studio",
  // Fill these in — they appear in the footer.
  institution: "[Institution / Programme]",
  guide: "[Faculty guide]",
  year: "[Year]",
  siteArea: "[Site area]",
  email: "[email@example.com]",
};

/**
 * Primary navigation. Order here = order in the header, the menu,
 * the home-page chapter doors and the "next chapter" links.
 * Add a page: create /src/app/<route>/page.tsx and add an item here.
 */
export const nav: NavItem[] = [
  {
    href: "/",
    anchor: "/#story",
    label: "The Foundation",
    subtitle: "Problem · Research · Users",
    numeral: "I",
    number: "01",
    blurb: "The problem, the research and the families the house is for.",
    cover: photos.familySunset,
    doorImage: photos.doorFoundation,
  },
  {
    href: "/case-studies",
    label: "The Discovery",
    subtitle: "Literature & Live Case Studies",
    numeral: "II",
    number: "02",
    blurb: "Precedents studied for space, sequence and atmosphere.",
    cover: photos.exteriorTimber,
    doorImage: photos.doorDiscovery,
  },
  {
    href: "/concept",
    label: "The Soul of Casita",
    subtitle: "Concept · Moodboard · Materials",
    numeral: "III",
    number: "03",
    blurb: "Encanto, the moodboard, the palette and the material board.",
    cover: photos.ceramics,
    doorImage: photos.doorSoul,
  },
  {
    href: "/planning",
    label: "The Blueprint",
    subtitle: "Zoning · Adjacency · Plans & Sections",
    numeral: "IV",
    number: "04",
    blurb: "Zoning, adjacency, circulation and the drawn plans and sections.",
    cover: photos.stair,
    doorImage: photos.doorBlueprint,
  },
  {
    href: "/renders",
    label: "Step Inside",
    subtitle: "3D Model & Renderings",
    numeral: "V",
    number: "05",
    blurb: "The finished interiors, room by room.",
    cover: photos.livingWarm,
    doorImage: photos.doorInside,
  },
];

export const visibleNav = nav.filter((n) => !n.hidden);

export const chapterFor = (href: string) => visibleNav.find((n) => (n.href === "/" ? href === "/" : href.startsWith(n.href)));

export function nextChapter(href: string): NavItem {
  const i = visibleNav.findIndex((n) => n.href === href);
  return visibleNav[(i + 1) % visibleNav.length];
}
