import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { AdjacencyMatrix } from "@/components/planning/AdjacencyMatrix";
import { DiagramViewer } from "@/components/planning/DiagramViewer";
import { NextChapter } from "@/components/sections/NextChapter";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { photos } from "@/content/media";
import { adjacencies, diagramGroups, planningIntro, plans, spaces, zoneColors } from "@/content/planning";

export const metadata: Metadata = { title: "IV · The Blueprint — Zoning, Adjacency & Plans" };

export default function PlanningPage() {
  const planGroups = plans.map((p) => ({
    id: p.id,
    label: p.label,
    title: p.label,
    description: "[Describe this drawing set — what it shows and the key decisions it records.]",
    items: p.drawings,
  }));

  return (
    <>
      <PageHero
        number="04"
        eyebrow="Zoning · Adjacency · Plans"
        title="Planning the shape of togetherness."
        italic="togetherness."
        intro={planningIntro.body}
        image={photos.stair}
        note="every room needs a neighbour"
      />

      {/* Process strip */}
      <section className="container-x pb-12">
        <ol className="grid grid-cols-2 gap-px bg-ink/15 md:grid-cols-5">
          {["Programme", "Zoning", "Adjacency", "Circulation", "Plan"].map((s, i) => (
            <Reveal as="li" key={s} delay={i * 0.06} className="bg-paper p-5 md:p-6">
              <span className="font-serif text-sm italic text-burgundy">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-6 font-serif text-2xl">{s}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="container-x py-20 md:py-28">
        <SectionHeading
          number="4.1"
          eyebrow="Diagrams"
          title="Zoning, bubbles and adjacency."
          intro="Choose a diagram type to view it large. Click a drawing to open it full-screen and zoom in to read the detail."
        />
        <div className="mt-14 md:mt-20">
          <DiagramViewer groups={diagramGroups} idPrefix="diagrams" />
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            number="4.2"
            eyebrow="Adjacency matrix — interactive"
            title="Which rooms need each other."
            intro="[Explain the adjacency logic.] This matrix is generated from data, so renaming a space or changing a relationship updates it instantly."
          />
          <div className="mt-14 md:mt-20">
            <AdjacencyMatrix spaces={spaces} adjacencies={adjacencies} zoneColors={zoneColors} />
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <SectionHeading
          number="4.3"
          eyebrow="Layouts & plans"
          title="From diagram to drawing."
          intro="Conceptual layouts, floor plans, furniture layouts and detailed plans. Every sheet opens full-screen."
        />
        <div className="mt-14 md:mt-20">
          <DiagramViewer groups={planGroups} idPrefix="plans" />
        </div>
      </section>

      <NextChapter current="/planning" />
    </>
  );
}
