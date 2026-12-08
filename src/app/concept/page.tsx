import type { Metadata } from "next";
import { ConceptEvolution, SpatialTranslation } from "@/components/concept/ConceptEvolution";
import { HorizontalParallels } from "@/components/concept/HorizontalParallels";
import { MaterialBoard } from "@/components/concept/MaterialBoard";
import { Moodboard } from "@/components/concept/Moodboard";
import { NarrativeChapters } from "@/components/concept/NarrativeChapters";
import { Palette, PaletteApplications } from "@/components/concept/Palette";
import { CharacterSpaces } from "@/components/concept/spaces/CharacterSpaces";
import { Filmstrip } from "@/components/gallery/Filmstrip";
import { NextChapter } from "@/components/sections/NextChapter";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  characterSpaces,
  conceptIntro,
  furnitureAndLighting,
  furnitureIntro,
  materialGroups,
  materialStrategy,
  materials,
  moodTags,
  moodboard,
  narrative,
  palette,
  paletteApplications,
  paletteContinuity,
  paletteIntro,
  spacesIntro,
} from "@/content/concept";
import { photos } from "@/content/media";

export const metadata: Metadata = { title: "III · The Soul of Casita — Concept, Moodboard & Materials" };

export default function ConceptPage() {
  return (
    <>
      <PageHero
        number="03"
        eyebrow="Concept · Moodboard · Materials"
        title="A house that is part of the family."
        italic="family."
        intro={conceptIntro.body}
        image={photos.candle}
        note="a house that is part of the family"
      />

      {/* Concept development */}
      <section className="container-x py-20 md:py-32">
        <SectionHeading
          number="3.1"
          eyebrow="Concept development"
          title="From a story about a house to a house that holds stories."
        />
        <ConceptEvolution />
      </section>

      {/* 3.1 continued: the five character-inspired spaces */}
      <CharacterSpaces intro={spacesIntro} spaces={characterSpaces} />

      {/* 3.1 continued: spatial translation + concept statement */}
      <section className="container-x py-20 md:py-32">
        <SpatialTranslation />
      </section>

      {/* Encanto inspiration */}
      <section className="bg-ivory py-20 md:py-32">
        <div className="container-x mb-12 md:mb-16">
          <SectionHeading
            number="3.2"
            eyebrow="Inspiration — Disney's Encanto"
            title="The Casita, read as architecture."
            intro="The film is used as a lens, not a theme. Its ideas about a home — shelter, identity, gathering, memory and repair — become quiet spatial principles."
          />
        </div>
        <HorizontalParallels />
      </section>

      {/* Design narrative */}
      <section className="container-x py-20 md:py-32">
        <SectionHeading number="3.3" eyebrow="Design narrative" title="The story the building tells." />
        <NarrativeChapters chapters={narrative} />
      </section>

      {/* Moodboard */}
      <section className="container-x py-20 md:py-32" id="moodboard">
        <SectionHeading
          number="3.4"
          eyebrow="Moodboard"
          title="Warm, worn, gathered."
          intro="The visual identity of a colourful Colombian colonial family home. Filter the board by theme, shuffle the collage or switch to an even grid. Click any image to see it large."
        />
        <div className="mt-14 md:mt-20">
          <Moodboard items={moodboard} tags={moodTags} />
        </div>
      </section>

      {/* Palette */}
      <section className="py-20 md:py-32">
        <div className="container-x">
          <SectionHeading number="3.5" eyebrow="Colour palette" title="Colours of earth and candlelight." intro={paletteIntro} />
          <div className="mt-14 md:mt-20">
            <Palette swatches={palette} />
          </div>
          <PaletteApplications swatches={palette} applications={paletteApplications} continuity={paletteContinuity} />
        </div>
      </section>

      {/* Material board */}
      <section className="contours bg-sand/50 py-20 md:py-32" id="materials">
        <div className="container-x">
          <SectionHeading
            number="3.6"
            eyebrow="Material board & textures"
            title="Materials that feel like home."
            intro="Hover over a sample to lift it and read its label; click to see it larger."
          />
          <p className="mt-10 max-w-4xl font-serif text-[clamp(1.2rem,1.8vw,1.5rem)] leading-relaxed text-ink/85 md:mt-14">{materialStrategy}</p>
          <div className="mt-12 md:mt-16">
            <MaterialBoard materials={materials} groups={materialGroups} />
          </div>
        </div>
      </section>

      {/* Furniture & lighting */}
      <section className="py-20 md:py-32">
        <div className="container-x mb-4">
          <SectionHeading number="3.7" eyebrow="Furniture & lighting inspiration" title="Things to gather around." intro={furnitureIntro} />
        </div>
        <Filmstrip items={furnitureAndLighting} />
      </section>

      <NextChapter current="/concept" />
    </>
  );
}
