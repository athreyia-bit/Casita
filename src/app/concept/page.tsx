import type { Metadata } from "next";
import { HorizontalParallels } from "@/components/concept/HorizontalParallels";
import { MaterialBoard } from "@/components/concept/MaterialBoard";
import { Moodboard } from "@/components/concept/Moodboard";
import { Palette } from "@/components/concept/Palette";
import { Figure } from "@/components/gallery/Figure";
import { Filmstrip } from "@/components/gallery/Filmstrip";
import { Reveal } from "@/components/motion/Reveal";
import { NextChapter } from "@/components/sections/NextChapter";
import { PageHero } from "@/components/sections/PageHero";
import { Rich } from "@/components/ui/Rich";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  conceptDiagrams,
  conceptIntro,
  furnitureAndLighting,
  materials,
  moodTags,
  moodboard,
  narrative,
  palette,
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
          intro="[Describe how the concept evolved — sketches, iterations and the moment the Encanto idea took shape.]"
        />
        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-12">
          <Figure media={conceptDiagrams[0]} group={conceptDiagrams} index={0} aspect="aspect-[16/11]" fit="contain" className="md:col-span-7" sizes="60vw" label="Dwg. 3.1" />
          <Figure media={conceptDiagrams[1]} group={conceptDiagrams} index={1} aspect="aspect-[16/11]" fit="contain" className="md:col-span-5 md:mt-32" sizes="40vw" label="Dwg. 3.2" />
        </div>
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
        <ol className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {narrative.map((c, i) => (
            <Reveal as="li" key={i} delay={i * 0.1} className={`border-t border-ink/15 pt-6 ${i === 1 ? "md:mt-16" : i === 2 ? "md:mt-32" : ""}`}>
              <p className="font-serif text-sm italic text-burgundy">{c.label}</p>
              <h3 className="mt-3 text-3xl">
                <Rich text={c.title} />
              </h3>
              <p className="mt-3 leading-relaxed text-earth/80">
                <Rich text={c.body} />
              </p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Moodboard */}
      <section className="container-x py-20 md:py-32" id="moodboard">
        <SectionHeading
          number="3.4"
          eyebrow="Moodboard"
          title="Warm, worn, gathered."
          intro="Filter the board by theme, shuffle the collage or switch to an even grid. Click any image to see it large."
        />
        <div className="mt-14 md:mt-20">
          <Moodboard items={moodboard} tags={moodTags} />
        </div>
      </section>

      {/* Palette */}
      <section className="py-20 md:py-32">
        <div className="container-x">
          <SectionHeading number="3.5" eyebrow="Colour palette" title="Colours of earth and candlelight." intro="[Explain the colour strategy and how it shifts between gathering, play and quiet spaces.] Hover a colour to read its role; click to copy its value." />
          <div className="mt-14 md:mt-20">
            <Palette swatches={palette} />
          </div>
        </div>
      </section>

      {/* Material board */}
      <section className="contours bg-sand/50 py-20 md:py-32" id="materials">
        <div className="container-x">
          <SectionHeading number="3.6" eyebrow="Material board & textures" title="Materials that feel like home." intro="[Summarise the material strategy: natural, tactile, durable and safe for all ages.] Select a sample to read its specification." />
          <div className="mt-14 md:mt-20">
            <MaterialBoard materials={materials} />
          </div>
        </div>
      </section>

      {/* Furniture & lighting */}
      <section className="py-20 md:py-32">
        <div className="container-x mb-4">
          <SectionHeading number="3.7" eyebrow="Furniture & lighting inspiration" title="Things to gather around." intro="[Describe the furniture and lighting direction — scale, softness, warmth and flexibility.]" />
        </div>
        <Filmstrip items={furnitureAndLighting} />
      </section>

      <NextChapter current="/concept" />
    </>
  );
}
