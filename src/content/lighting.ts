/**
 * CEILING & LIGHTING SCHEME — by space
 *
 * The atmosphere for each space follows the designer's brief. Ceiling
 * treatments and fixtures refer to the components in
 * src/components/lighting/. Positions, room sizes and ceiling heights are
 * NOT set here: they come from the SketchUp model once it is exported, and
 * the ceilings are fitted under its existing structure without changing
 * any wall, opening, furniture or room size.
 */

export type FixtureKind =
  | "Woven cane pendant"
  | "Ceramic pendant"
  | "Brass chandelier"
  | "Lantern sconce"
  | "Recessed downlight"
  | "Concealed cove"
  | "Linear task pendant"
  | "Accent spot"
  | "Path bollard"
  | "Garden post lantern"
  | "Garden uplight";

export type SpaceLighting = {
  space: string;
  /** The atmosphere, from the brief */
  character: string;
  ceiling: string;
  fixtures: { kind: FixtureKind; role: "Decorative" | "Ambient" | "Task" | "Accent" | "Pathway" | "Outdoor"; use: string }[];
  /** Colour temperature range, kelvin */
  kelvin: [number, number];
  control: string;
};

export const lightingIntro = {
  eyebrow: "Ceiling & lighting",
  title: "Light that feels like home.",
  body: "A ceiling and lighting scheme for both floors of Casita: warm, layered light that brings out the colour and craft of the interiors, with each space given its own character. Below is the fixture and ceiling library, shown in a neutral test bay rather than the building. Each piece is a real 3D object that lights the surfaces around it. Use the controls to switch the lights, move from day to night, warm the whole scheme or dim it.",
  pending: "The fixtures and ceilings will be placed into Casita's own rooms once the SketchUp model has been exported as GLB files. Until then, nothing here changes the building.",
};

export const spaceLighting: SpaceLighting[] = [
  {
    space: "The Highlands",
    character: "Warm, welcoming ambient lighting that creates a cosy arrival experience.",
    ceiling: "Lime plaster between exposed timber beams.",
    fixtures: [
      { kind: "Woven cane pendant", role: "Decorative", use: "A cluster over the waiting seating, the first light you see on arrival." },
      { kind: "Lantern sconce", role: "Decorative", use: "At the entrance and along the walls, at about 1.8 m." },
      { kind: "Concealed cove", role: "Ambient", use: "Along the beams' wall plates, washing the plaster with soft light." },
      { kind: "Accent spot", role: "Accent", use: "On artwork and planting." },
    ],
    kelvin: [2400, 2700],
    control: "Dimmable; a warm evening setting.",
  },
  {
    space: "The Nest",
    character: "Soft, diffused lighting that encourages comfortable conversation and reflection.",
    ceiling: "Textured lime plaster with a recessed perimeter cove.",
    fixtures: [
      { kind: "Concealed cove", role: "Ambient", use: "Indirect light bounced off the plaster, so no one sits under a bright point." },
      { kind: "Woven cane pendant", role: "Decorative", use: "Hung low over each pod, the weave softening the lamp." },
      { kind: "Lantern sconce", role: "Decorative", use: "Low, at the pod entrances." },
    ],
    kelvin: [2400, 2700],
    control: "Dimmable per pod. No downlights directly above seating, so faces are never lit from overhead.",
  },
  {
    space: "The Hearth",
    character: "Warm pendant lighting above the kitchen island and dining table, supported by practical task lighting.",
    ceiling: "Timber coffers with handmade terracotta tiles set between them.",
    fixtures: [
      { kind: "Ceramic pendant", role: "Decorative", use: "A row over the kitchen island, in the palette's glazes." },
      { kind: "Brass chandelier", role: "Decorative", use: "Over the shared dining table." },
      { kind: "Linear task pendant", role: "Task", use: "Even light along the cooking and preparation counters." },
      { kind: "Recessed downlight", role: "Task", use: "Along the worktops and the hob, at 3000 K for accurate colour." },
    ],
    kelvin: [2700, 3000],
    control: "Separate circuits for cooking (task) and dining (decorative), so the room can move from cooking to a meal.",
  },
  {
    space: "Blooming Valley",
    character: "Natural daylight as the primary feature, complemented by subtle garden and pathway lighting.",
    ceiling: "Open timber pergola rafters where the garden is covered, letting daylight through. (Depends on the model: which parts are covered.)",
    fixtures: [
      { kind: "Path bollard", role: "Pathway", use: "Low light along the garden paths, kept off the planting." },
      { kind: "Garden uplight", role: "Outdoor", use: "Under trees and planted beds." },
      { kind: "Garden post lantern", role: "Outdoor", use: "At path junctions and seating." },
    ],
    kelvin: [2200, 2700],
    control: "Off by day; on at dusk.",
  },
  {
    space: "The Dune",
    character: "Adjustable, dimmable and indirect lighting with carefully controlled illumination to support sensory decompression. No harsh glare or excessive brightness.",
    ceiling: "Smooth lime plaster with a deep perimeter cove, so every light source is concealed.",
    fixtures: [
      { kind: "Concealed cove", role: "Ambient", use: "The only general light: indirect, glare-free and fully dimmable." },
      { kind: "Accent spot", role: "Accent", use: "Very low, wide-beam wash on the tactile walls, never aimed at eye level." },
    ],
    kelvin: [2200, 2700],
    control: "Fully dimmable from 0 to 100%, with warm ambient mode always available. No visible lamps and no downlights over the sand area.",
  },
  {
    space: "Workshop and activity spaces",
    character: "Flexible, comfortable lighting that supports different activities without feeling clinical.",
    ceiling: "Exposed timber rafters or beams, depending on the room in the model.",
    fixtures: [
      { kind: "Linear task pendant", role: "Task", use: "Over the making and work tables." },
      { kind: "Recessed downlight", role: "Ambient", use: "Even general light, glare-free reflectors." },
      { kind: "Woven cane pendant", role: "Decorative", use: "To keep the rooms warm and domestic." },
      { kind: "Accent spot", role: "Accent", use: "On displays of the families' own work." },
    ],
    kelvin: [2700, 3500],
    control: "Scenes for making (brighter, 3000–3500 K), gathering and winding down (warm, dimmed).",
  },
  {
    space: "Circulation",
    character: "Soft pathway lighting.",
    ceiling: "Lime plaster, following the rooms either side.",
    fixtures: [
      { kind: "Lantern sconce", role: "Decorative", use: "Along corridors and the stair." },
      { kind: "Path bollard", role: "Pathway", use: "Outside, along the approach to the arched entrance." },
    ],
    kelvin: [2400, 2700],
    control: "Dimmed at night as a gentle guide.",
  },
];
