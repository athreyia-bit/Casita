import { photos } from "./media";
import type { Media, Render } from "./types";

/**
 * 3D MODEL & RENDERINGS
 * Order = order on the page. `emphasis: "hero"` gets a full-bleed slot.
 * Categories build the filter bar automatically.
 */

export const rendersIntro = {
  title: "Stepping inside.",
  body: "[Introduce the final visualisations: the software used, the moments chosen and what each view is meant to show.]",
};

export const renders: Render[] = [
  { ...photos.livingWarm, title: "[Family lounge]", category: "Interior", emphasis: "hero", caption: "[Render caption]" },
  { ...photos.loungeEarthy, title: "[Gathering hall]", category: "Interior", emphasis: "large", caption: "[Render caption]" },
  { ...photos.dining, title: "[Shared kitchen & dining]", category: "Rooms", caption: "[Render caption]" },
  { ...photos.livingTerracotta, title: "[Workshop studio]", category: "Rooms", caption: "[Render caption]" },
  { ...photos.exteriorDusk, title: "[Approach at dusk]", category: "Exterior", emphasis: "large", caption: "[Render caption]" },
  { ...photos.livingRattan, title: "[Family suite]", category: "Rooms", caption: "[Render caption]" },
  { ...photos.stair, title: "[Stair & light well]", category: "Perspective", caption: "[Render caption]" },
  { ...photos.consoleArch, title: "[Arched threshold]", category: "Details", caption: "[Render caption]" },
  { ...photos.bath, title: "[Wellness room]", category: "Rooms", caption: "[Render caption]" },
  { ...photos.livingSoft, title: "[Quiet room]", category: "Interior", caption: "[Render caption]" },
  { ...photos.galleryLiving, title: "[Memory wall]", category: "Details", caption: "[Render caption]" },
  { ...photos.exteriorTimber, title: "[Courtyard]", category: "Exterior", caption: "[Render caption]" },
  { ...photos.livingGarden, title: "[Reading corner]", category: "Perspective", caption: "[Render caption]" },
];

/** 3D model screenshots for the model ↔ render comparison */
export const modelComparison: { model: Media; render: Media; title: string } = {
  title: "[Space name] — model to render",
  // Placeholder uses the render itself (shown desaturated as a "clay" view).
  // Replace with an actual 3D-model screenshot from the same camera.
  model: { ...photos.livingWarm, alt: "3D model view (placeholder)" },
  render: { ...photos.livingWarm, alt: "Final render (placeholder)" },
};

export const modelViews: Media[] = [
  { ...photos.exteriorModern, caption: "[Model view — axonometric]" },
  { ...photos.loftBrick, caption: "[Model view — section cut]" },
  { ...photos.exteriorNight, caption: "[Model view — massing]" },
];
