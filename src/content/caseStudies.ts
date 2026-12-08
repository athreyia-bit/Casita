import type { CaseStudy, Media } from "./types";

/**
 * CASE STUDIES
 * Two literature studies, taken from the designer's own A3 presentation
 * sheets, and one live case study. The drawings and photographs in
 * /public/images/case-studies/<study>/ are cropped directly from those
 * sheets (Fig. numbers below match the sheets); a3-sheet.jpg is the
 * whole sheet. The live study uses the designer's own photographs of
 * Amaha, each framed at its own proportions (`frame`).
 */

/** An image cut from an A3 sheet, or one of the designer's photographs */
const img = (dir: string, file: string, width: number, height: number, alt: string, caption?: string): Media => ({
  src: `/images/case-studies/${dir}/${file}`,
  alt,
  caption,
  width,
  height,
});

/**
 * Still a crop of the A3 sheet because the original has not been supplied.
 * Shown as it is (it is the designer's own work); replace the file with the
 * original at the same path and drop `sheetCrop` for `img` once it arrives.
 */
const sheetCrop = (dir: string, file: string, width: number, height: number, alt: string, caption?: string): Media => ({
  ...img(dir, file, width, height, alt, caption),
  pendingOriginal: true,
});

/** One of the designer's photographs of Amaha, framed at its own proportions */
const amaha = (file: string, width: number, height: number, frame: string, alt: string, caption: string): Media => ({
  ...img("amaha", file, width, height, alt, caption),
  frame,
});

const M = "maggies";
const C = "compos-mentis";

export const caseStudies: CaseStudy[] = [
  /* ───────────────────────── LITERATURE STUDY 1 ───────────────────────── */
  {
    slug: "case-study-01",
    kind: "Literature",
    label: "Literature Study 1",
    title: "Maggie's Manchester",
    subtitle: "A supportive space for people and families affected by cancer",
    location: "The Christie Hospital, 15 Kinnaird Rd, Manchester",
    typology: "Cancer support centre",
    year: "April 2016",
    area: "500 m² building · 1,922 m² site",
    architect: "Foster + Partners",
    facts: [
      ["Architect", "Foster + Partners"],
      ["Landscape", "Dan Pearson Studio"],
      ["Location", "The Christie Hospital, 15 Kinnaird Rd"],
      ["Completed", "April 2016"],
      ["Site area", "1,922 m²"],
      ["Building area", "500 m²"],
      ["Outdoor veranda", "239 m²"],
      ["Glasshouse", "30 m²"],
      ["Height", "6.15 m"],
      ["Storeys", "Single storey + mezzanine"],
    ],
    headings: {
      background: "Research & context",
      objectives: "Design process",
      existing: "Climate & site response",
      analysis: "Plan, elevations & typologies",
      documentation: "Images & documentation",
    },
    cover: sheetCrop(M, "aerial-rendering.jpg", 985, 480, "Aerial rendering of Maggie's Manchester: the timber-framed glasshouse and gardens", "Aerial rendering of the centre and its gardens (Fig. 7)"),
    intro:
      "Maggie's Manchester is a supportive space for people and families affected by cancer, offering a calming retreat from the clinical environment of The Christie Hospital.",
    background:
      "Designed by Foster + Partners, with landscape by Dan Pearson Studio, the centre integrates architecture, landscape and interior to promote emotional well-being and healing. It stands at The Christie Hospital, 15 Kinnaird Rd, and was completed in April 2016: a single storey with a mezzanine, 6.15 metres high, with a 500 m² building on a 1,922 m² site, a 239 m² outdoor veranda and a 30 m² glasshouse.",
    objectives: [
      "The design process began with understanding the emotional needs of patients and families, translating these into a welcoming, non-clinical environment.",
      "Through sketches and iterative studies, nature, natural light, flowing forms and spatial connections were explored to create a sense of calm and choice.",
      "The final design evolved by integrating landscape, activity-based spaces and domestic-scale interiors, creating a supportive setting for healing and social connection.",
    ],
    existingConditions:
      "The site has cool, mild conditions with rainfall throughout the year. The building answers with deep overhangs for rain protection, a south-facing glasshouse for daylight and warmth, extensive glazing for garden views, courtyards and gardens for outdoor connection, and natural ventilation and fresh-air access through openable glazing and sheltered terraces.",
    spatialAnalysis:
      "The ground-floor plan identifies eight spaces: (1) entrance, (2) kitchen, (3) sitting room, (4) the 'cockpit' greenhouse, (5) consultation / activity room, (6) mezzanine, (7) court and (8) garden. Activity-based spaces such as the kitchen, gardens and consultation rooms encourage social connection, creativity and learning. The chart sets out the building typologies in the project by area.",
    observations: [
      "Activity-based spaces — the kitchen, gardens and consultation rooms — encourage social connection, creativity and learning.",
      "Warm materials, natural textures and a calm palette create a sense of comfort and belonging, helping visitors feel at ease and supported.",
      "A south-facing glasshouse and extensive glazing bring daylight, warmth and views of the garden inside.",
      "Courtyards, gardens and sheltered terraces keep the building connected to the outdoors in a rainy climate.",
    ],
    takeaways: [
      "Architecture and interior design can support family healing by combining nature, choice and activity.",
      "The integration of light, landscape, materiality and spatial flow fosters emotional well-being, reduces stress and encourages connection.",
      "A setting that offers empowerment and a sense of normalcy — a retreat from the clinical environment.",
    ],
    gallery: [
      img(M, "interior-5-3.jpg", 357, 532, "Maggie's Manchester kitchen with a long island and pendant lights", "Kitchen (Fig. 5.3)"),
      img(M, "context-map.jpg", 834, 398, "Context map of Maggie's Manchester beside The Christie Hospital", "Context / location (Fig. 3)"),
      img(M, "interior-5-1.jpg", 359, 502, "Dining table inside the glasshouse among plants", "Glasshouse (Fig. 5.1)"),
      img(M, "interior-5-2.jpg", 357, 500, "Timber roof structure over the mezzanine", "Timber roof and mezzanine (Fig. 5.2)"),
      img(M, "interior-5-4.jpg", 357, 531, "Visitors seated at tables in the main space", "Interior (Fig. 5.4)"),
      sheetCrop(M, "hero-glasshouse-a.jpg", 215, 180, "The glasshouse roof seen from above among the gardens", "Glasshouse and gardens"),
      sheetCrop(M, "hero-glasshouse-b.jpg", 235, 180, "The pointed timber-and-glass greenhouse", "The 'cockpit' greenhouse"),
      sheetCrop(M, "garden-path.jpg", 190, 170, "Garden path through planting", "Garden"),
    ],
    diagrams: [
      img(M, "ground-floor-plan.jpg", 1492, 383, "Ground-floor plan of Maggie's Manchester with eight numbered spaces", "Ground-floor plan (Fig. 1)"),
      sheetCrop(M, "typology-chart.jpg", 472, 228, "Chart of building typologies in the project by area", "Building typologies in the project (Fig. 6)"),
      img(M, "south-elevation.jpg", 1475, 232, "South elevation", "South elevation (Fig. 2.1)"),
      img(M, "west-elevation.jpg", 1463, 253, "West elevation", "West elevation (Fig. 2.2)"),
      img(M, "sketch-4-1.jpg", 721, 362, "Process sketch: zoning of the plan and gardens", "Process sketch (Fig. 4.1)"),
      img(M, "sketch-4-2.jpg", 508, 327, "Process sketch: perspective of the building and garden", "Process sketch (Fig. 4.2)"),
      img(M, "sketch-4-3.jpg", 531, 322, "Process sketch: annotated plan", "Process sketch (Fig. 4.3)"),
      img(M, "sketch-4-4.jpg", 457, 307, "Process sketch: planting and greenhouse", "Process sketch (Fig. 4.4)"),
    ],
    sheet: img(M, "a3-sheet.jpg", 2000, 1412, "Literature Study 1 — Maggie's Manchester: the full A3 presentation sheet", "Literature Study 1 — Maggie's Manchester, full A3 presentation sheet"),
  },

  /* ───────────────────────── LITERATURE STUDY 2 ───────────────────────── */
  {
    slug: "case-study-02",
    kind: "Literature",
    label: "Literature Study 2",
    title: "Compos Mentis",
    subtitle: "A humane, domestic psychiatric care facility",
    location: "Ranchi, Jharkhand, India",
    typology: "Psychiatric infirmary",
    year: "2023",
    area: "239 m² site",
    architect: "Spacemagus",
    facts: [
      ["Architect", "Spacemagus"],
      ["Location", "Ranchi, Jharkhand, India"],
      ["Completed", "2023"],
      ["Site area", "239 m²"],
      ["Typology", "Psychiatric infirmary"],
    ],
    headings: {
      background: "Site & context",
      objectives: "Design approach",
      existing: "Materials",
      analysis: "Plans, bubble diagrams & circulation",
      observations: "Key inferences",
      documentation: "Images & documentation",
    },
    cover: sheetCrop(C, "rendering.jpg", 1090, 215, "Watercolour rendering of Compos Mentis with its courtyard and trees", "Rendering (Fig. 1)"),
    intro:
      "Compos Mentis is a psychiatric care facility designed to move away from the traditional institutional character of mental healthcare.",
    background:
      "It creates a humane, nurturing and non-threatening environment using courtyards, natural light, local materials and a domestic scale, supporting both patients and their caregivers. The project demonstrates how healing spaces can be made less clinical and more familiar, creating a sense of dignity, comfort and belonging for both patients and caregivers. This approach makes Compos Mentis a relevant precedent for understanding how psychological care can be supported through spatial planning, sensory experience and human-centred design.",
    objectives: [
      "A humane, nurturing and non-threatening environment, made with courtyards and natural light.",
      "Local materials and a domestic scale, so healing spaces feel less clinical and more familiar.",
      "Support for patients and their caregivers alike — a sense of dignity, comfort and belonging for both.",
    ],
    existingConditions:
      "The material palette is bricks, stone, cement, steel and glass. Local materials, natural textures and a strong connection to the surrounding landscape further reduce the feeling of being inside an institution.",
    spatialAnalysis:
      "Instead of treating circulation as merely a way to move between rooms, the project uses courtyards and visual connections as moments of pause and orientation. The building creates a gradual transition from public areas such as the entrance and waiting spaces to more private patient and caregiver areas. The plans, bubble diagrams, sections and typology chart below are from the study sheet.",
    observations: [
      "Compos Mentis challenges the conventional institutional character of psychiatric healthcare by creating a humane, domestic and non-clinical environment.",
      "The design is organised around open-to-sky courtyards, allowing nature, daylight and fresh air to become part of the everyday therapeutic experience.",
      "Courtyards and visual connections turn circulation into moments of pause and orientation.",
      "A gradual transition leads from public entrance and waiting spaces to more private patient and caregiver areas.",
    ],
    takeaways: [
      "Institutional → Domestic → Connected to Nature → Emotionally Supportive.",
      "Open-to-sky courtyards let nature, daylight and fresh air become part of everyday care.",
      "Local materials, natural textures and the surrounding landscape reduce the feeling of being inside an institution.",
    ],
    gallery: [
      img(C, "courtyard.jpg", 400, 549, "Brick courtyard wall with planting and steel-framed glazing", "Courtyard"),
      sheetCrop(C, "site-map.jpg", 400, 278, "Site context map of Compos Mentis off Sabri Nagar Road", "Site context (Fig. 4)"),
      img(C, "interior-8-4.jpg", 808, 435, "Brick and steel interior opening onto a planted courtyard", "Brick, steel and glass around a courtyard"),
      img(C, "interior-8-1.jpg", 833, 499, "Waiting area with a brick wall, books and patterned steel windows", "Interior"),
      img(C, "interior-8-2.jpg", 805, 495, "Corridor along an open-to-sky courtyard", "Corridor and courtyard"),
      img(C, "interior-8-3.jpg", 827, 435, "Ward with green beds under clerestory windows", "Ward"),
    ],
    diagrams: [
      img(C, "ground-floor-plan.jpg", 705, 578, "Ground-floor plan of Compos Mentis with legend", "Ground-floor plan (Fig. 2.1)"),
      img(C, "first-floor-plan.jpg", 789, 549, "First-floor plan of Compos Mentis with legend", "First-floor plan (Fig. 2.2)"),
      img(C, "bubble-ground.jpg", 617, 537, "Bubble diagram and circulation, ground floor", "Bubble diagram + circulation — ground floor (Fig. 3.1)"),
      sheetCrop(C, "bubble-first.jpg", 235, 195, "Bubble diagram and circulation, first floor", "Bubble diagram + circulation — first floor (Fig. 3.2)"),
      sheetCrop(C, "typology-chart.jpg", 540, 253, "Chart of building typologies in the project by area, total 239 square metres", "Building typologies in the project"),
      sheetCrop(C, "materials.jpg", 520, 113, "Material samples: bricks, stone, cement, steel and glass", "Materials (Fig. 5.1–5.5)"),
      sheetCrop(C, "axonometric.jpg", 435, 460, "Axonometric drawings showing the courtyards, cut-outs and the sloping site", "Axonometric (Fig. 6)"),
      sheetCrop(C, "section-1.jpg", 243, 210, "Section sketch 1 through the waiting area, courtyard and kitchen", "Section sketch 1 (Fig. 7.1)"),
      sheetCrop(C, "section-2.jpg", 333, 168, "Section sketch 2 across the site", "Section sketch 2 (Fig. 7.2)"),
      sheetCrop(C, "sketch-7-3.jpg", 165, 185, "Sketch of light and air through the building", "Sketch (Fig. 7.3)"),
    ],
    sheet: img(C, "a3-sheet.jpg", 2000, 1412, "Literature Study 2 — Compos Mentis: the full A3 presentation sheet", "Literature Study 2 — Compos Mentis, full A3 presentation sheet"),
  },

  /* ───────────────────────── LIVE CASE STUDY ───────────────────────── */
  {
    slug: "case-study-03",
    kind: "Live",
    label: "Live Case Study",
    title: "Amaha Mental Health Hospital",
    subtitle: "A super-speciality inpatient mental health hospital",
    location: "Thanisandra, Bengaluru, India",
    typology: "Inpatient psychiatric hospital",
    year: "2025",
    facts: [
      ["Project", "Amaha Mental Health Hospital"],
      ["Location", "Thanisandra, Bengaluru, Karnataka"],
      ["Organisation", "Amaha"],
      ["Typology", "Super-speciality inpatient psychiatric hospital"],
      ["Opened", "August 2025"],
      ["Beds", "27"],
      ["Care units", "Psychiatric ICU (PICU) · acute care ward"],
      ["Rooms", "Single suite · single · twin sharing"],
      ["Care", "24/7 on-site psychiatric team"],
      ["Compliance", "MHRB guidelines, Government of Karnataka"],
    ],
    headings: {
      introduction: "Project introduction",
      background: "Site & context",
      objectives: "Functional spaces",
      existing: "Therapeutic environment",
      analysis: "Spatial planning & circulation",
      observations: "Family involvement & care",
      takeaways: "Key design inferences",
      documentation: "Site-visit documentation",
    },
    cover: amaha("corridor.jpg", 1024, 683, "aspect-[3/2]", "A corridor at Amaha Mental Health Hospital lined with timber doors and glazed panels, with planters and low shelving", "A corridor of timber doors, glazed panels and planters"),
    intro:
      "Amaha Mental Health Hospital is a purpose-built, 27-bed super-speciality inpatient hospital for people facing acute mental health distress, opened by Amaha in Thanisandra, Bengaluru, in 2025.",
    background:
      "The hospital is at 463, 14th Cross, M.C.E.C.H.S. Layout Main Road, Dr Shivarama Karanth Nagar, Bengaluru 560077, in Thanisandra. Karnataka's Health Minister, Dinesh Gundu Rao, inaugurated it in August 2025. It is run by Amaha, a mental health provider for adults and children, and was described at its launch as 'built to global standards but tailored for our cultural realities'. [Add your own site-visit notes on the surroundings, the approach and the setting.]",
    objectives: [
      "Accommodation — single suite rooms, single rooms and twin-sharing rooms, dedicated work desks, accommodation for caregivers and comfortable waiting areas.",
      "Clinical — outpatient consultation (OPD), an acute care ward and a dedicated psychiatric intensive care unit (PICU), Deep TMS, ECT under psychiatric and anaesthesiology supervision, diagnostic and lab support, and a 24/7 ambulance service.",
      "Therapy, recreation & dining — an art and activity room, fitness and gym facilities, indoor games, a reading and library zone, community engagement zones and a dining area, with meals planned by clinical nutritionists.",
    ],
    existingConditions:
      "Treatment combines psychiatry and psychotherapy — individual, family and group therapy, EMDR and DBT — with occupational therapy, physiotherapy and Ayurvedic therapy. Yoga, art therapy, dance movement therapy, relaxation and spa therapies, and movie nights extend care beyond the consultation room. Amaha describes the environment as designed for 'psychological safety, medical readiness, and recovery-oriented structure'.",
    spatialAnalysis:
      "Amaha describes the hospital as 'a carefully designed space for recovery, privacy, and well-being'. Care is organised across a dedicated psychiatric intensive care unit for acute distress, an acute care ward and recovery-focused shared rooms, with outpatient consultation, waiting areas and caregiver accommodation in the same facility. [Add your site-visit observations on how these spaces are arranged, how privacy is handled, the circulation and the patient journey.]",
    observations: [
      "Caregivers can consult with care managers or therapists, and receive daily clinical updates from the treating team.",
      "Each family has a dedicated care manager as its point of contact.",
      "Visiting is flexible — visiting hours are structured but considerate.",
      "Accommodation is provided for caregivers.",
      "The care team is on site 24/7: psychiatrists, doctors, nurses and support staff.",
      "An average stay is around two weeks, ranging from one week to two months.",
    ],
    takeaways: [
      "Recovery involves the family: caregiver accommodation, family therapy and daily updates bring relatives into care — the starting point of CASITA.",
      "Recreation is part of therapy: art, yoga, dance movement, games, reading and shared meals sit alongside clinical treatment.",
      "Spaces can be graded by need, from intensive care to recovery-focused shared rooms — CASITA can likewise balance private retreat with shared family spaces.",
      "Psychological safety and privacy can be designed for — CASITA aims to provide them in a home-like, non-clinical setting.",
    ],
    gallery: [
      amaha("reception.jpg", 367, 232, "aspect-[367/232]", "The reception at Amaha Mental Health Hospital, with the Amaha logo on the wall behind the desk, plants and a sofa", "The reception"),
      amaha("shared-room.jpg", 680, 510, "aspect-[4/3]", "A room at Amaha Mental Health Hospital with two beds, green curtains and timber furniture, as a staff member arranges the cushions", "A shared room with two beds"),
      amaha("sitting-room.jpg", 547, 365, "aspect-[3/2]", "A sitting room at Amaha Mental Health Hospital with armchairs, a sofa, a round timber table, a rug and a pendant lamp", "A sitting room with armchairs, a sofa and a low table"),
      amaha("consultation-room.jpg", 516, 387, "aspect-[4/3]", "A room at Amaha Mental Health Hospital with a table and chairs and a whiteboard, opening into a smaller room with a desk", "A room with a table, chairs and a whiteboard"),
    ],
    diagrams: [],
    sources: [
      { label: "Amaha — Mental Health Hospital, Bangalore", href: "https://www.amahahealth.com/mental-health-hospital-bangalore/" },
      { label: "Amaha — Amaha Mental Health Hospital (services)", href: "https://www.amahahealth.com/services/amaha-mental-health-hospital/" },
      { label: "Amaha — Centre, Bengaluru", href: "https://www.amahahealth.com/centre-bengaluru/" },
      { label: "BioSpectrum India — inauguration report, August 2025", href: "https://www.biospectrumindia.com/news/102/26477/karnataka-health-minister-dinesh-gundu-rao-inaugurates-mental-health-hospital-amaha-in-bengaluru.html" },
      { label: "India Med Today — Amaha opens mental hospital in Bengaluru", href: "https://indiamedtoday.com/amaha-opens-mental-hospital-in-bengaluru/" },
    ],
  },
];

export const caseStudiesIntro = {
  title: "Learning from precedent.",
  body: "[Explain how the three precedents were chosen and what CASITA set out to learn from them — e.g. therapeutic environments, family-oriented spaces, retreat typologies.]",
};

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
