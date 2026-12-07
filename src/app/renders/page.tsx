import type { Metadata } from "next";
import { Filmstrip } from "@/components/gallery/Filmstrip";
import { Reveal } from "@/components/motion/Reveal";
import { CompareSlider } from "@/components/renders/CompareSlider";
import { RenderGallery } from "@/components/renders/RenderGallery";
import { RenderHero } from "@/components/renders/RenderHero";
import { RenderSlideshow } from "@/components/renders/RenderSlideshow";
import { NextChapter } from "@/components/sections/NextChapter";
import { Rich } from "@/components/ui/Rich";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { modelComparison, modelViews, renders, rendersIntro } from "@/content/renders";

export const metadata: Metadata = { title: "V · Step Inside — 3D Model & Renderings" };

export default function RendersPage() {
  const hero = renders.find((r) => r.emphasis === "hero") ?? renders[0];
  // The slideshow opens on a different view than the hero above it
  const featured = renders.filter((r) => r !== hero && (r.emphasis === "large" || r.category === "Rooms"));

  return (
    <>
      <RenderHero image={hero} intro={rendersIntro.body} />

      <section className="container-x py-20 md:py-28">
        <SectionHeading number="5.1" eyebrow="Room by room" title="A walk through the house." intro="Use the arrows, the timeline, your keyboard or a swipe to move from room to room." />
        <Reveal className="mt-14 md:mt-20">
          <RenderSlideshow items={featured} />
        </Reveal>
      </section>

      <section className="container-x py-20 md:py-28">
        <SectionHeading number="5.2" eyebrow="All views" title="Interiors, exteriors and details." intro="Filter by type. Every view opens full-screen." />
        <div className="mt-14 md:mt-20">
          <RenderGallery items={renders} />
        </div>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="container-x">
          <SectionHeading number="5.3" eyebrow="3D model" title="From model to atmosphere." tone="dark" intro="Drag across the image to compare the working 3D model with the finished render from the same viewpoint." />
          <Reveal className="mt-14 md:mt-20">
            <CompareSlider before={modelComparison.model} after={modelComparison.render} />
            <p className="mt-4 font-serif italic text-paper/70 [&_.tbc]:text-rose">
              <Rich text={modelComparison.title} />
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x mb-4">
          <SectionHeading number="5.4" eyebrow="Model screenshots" title="The model, from every side." intro="[Axonometrics, sections and massing views exported from the 3D model.]" />
        </div>
        <Filmstrip items={modelViews} aspect="aspect-[4/3]" itemClass="w-[82vw] sm:w-[56vw] lg:w-[38vw]" />
      </section>

      <NextChapter current="/renders" />
    </>
  );
}
