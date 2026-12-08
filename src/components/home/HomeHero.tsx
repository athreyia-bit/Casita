"use client";

import { animate, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { hero } from "@/content/home";
import { project } from "@/content/site";
import { Rich } from "@/components/ui/Rich";
import { CasitaHouse, DOOR_ORIGIN } from "@/components/illustration/CasitaHouse";
import { Annotation } from "@/components/illustration/Annotation";
import { useAmbientSound } from "@/components/sound/AmbientSound";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The opening spread of the storybook: the CASITA wordmark, the
 * illustrated house, and an invitation to open its doors. Opening the
 * doors swings them in, carries the visitor through the doorway in a
 * warm glow, and sets them down at the start of the story.
 */
export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const sound = useAmbientSound();
  const [open, setOpen] = useState(false);
  const [entering, setEntering] = useState(false);

  // Scroll parallax
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const houseY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  // Pointer parallax (desktop mouse only), smoothed
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 60, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 60, damping: 20 });
  const onPointerMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    rawX.set(((e.clientX - r.left) / r.width) * 2 - 1);
    rawY.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  // Entering the house: doors open → move through the doorway → the story
  const zoom = useMotionValue(1);
  const glow = useMotionValue(0);
  const enter = async () => {
    if (entering) return;
    setOpen(true);
    sound.playDoor();
    const story = document.getElementById("story");
    if (reduce) {
      story?.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }
    setEntering(true);
    animate(glow, 1, { duration: 0.8, delay: 1.35, ease: "easeIn" });
    await animate(zoom, 2.6, { duration: 1.9, delay: 0.55, ease: [0.65, 0, 0.35, 1] });
    if (story) window.scrollTo({ top: story.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    zoom.set(1);
    await animate(glow, 0, { duration: 1.1, ease: "easeOut" });
    setEntering(false);
  };

  return (
    <section ref={ref} onPointerMove={onPointerMove} className="relative overflow-hidden pt-20 md:pt-24" aria-label="CASITA — introduction">
      <motion.div style={{ opacity: fadeOut }} className="container-x relative">
        {/* Kicker row */}
        <motion.div
          className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span className="eyebrow text-earth/60">{hero.kicker}</span>
          <span className="eyebrow text-burgundy">A storybook in four chapters</span>
        </motion.div>

        {/* Display wordmark, sitting behind the house */}
        <motion.h1
          style={{ y: wordY }}
          className="relative z-0 mt-4 flex justify-between font-serif text-[clamp(4.6rem,19vw,19rem)] font-medium leading-[0.8] tracking-[-0.03em]"
          aria-label="Casita"
        >
          {"Casita".split("").map((l, i) => (
            <span key={i} className="overflow-hidden pb-[0.06em]" aria-hidden>
              <motion.span
                className={`block ${i === 5 ? "serif-italic text-burgundy" : ""}`}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.3, ease, delay: 0.2 + i * 0.07 }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <div className="relative grid gap-6 pb-20 lg:-mt-[7vw] lg:grid-cols-12 lg:pb-16">
          {/* Statement + invitation */}
          <motion.div
            className="relative z-20 order-2 lg:order-1 lg:col-span-4 lg:pt-[12vw]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.9 }}
          >
            <p className="font-serif text-[clamp(1.55rem,2.3vw,2.2rem)] leading-[1.15]">{hero.statement}</p>
            <button
              type="button"
              onClick={enter}
              data-cursor="open"
              className="group mt-8 inline-flex items-center gap-4 rounded-full border border-burgundy bg-burgundy py-2.5 pl-6 pr-2.5 text-paper transition-colors duration-500 hover:border-ink hover:bg-ink"
            >
              <span className="eyebrow">Open the doors</span>
              <span className="relative flex h-9 w-8 items-end justify-center overflow-hidden rounded-t-full bg-[#fbe7bf]" aria-hidden>
                <span className="absolute inset-y-0 left-0 w-1/2 origin-left bg-[#8e3a4f] transition-transform duration-700 [transform:perspective(60px)_rotateY(0deg)] group-hover:[transform:perspective(60px)_rotateY(72deg)]" />
                <span className="absolute inset-y-0 right-0 w-1/2 origin-right bg-[#8e3a4f] transition-transform duration-700 [transform:perspective(60px)_rotateY(0deg)] group-hover:[transform:perspective(60px)_rotateY(-72deg)]" />
                <span className="mb-2 h-1.5 w-1.5 rounded-full bg-candle" />
              </span>
            </button>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/15 pt-5 text-sm">
              {[
                ["Student Name", project.designer],
                ["SRN", project.srn],
                ["Semester", project.semester],
                ["Subject", project.subject],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="eyebrow mb-1 text-earth/45">{k}</dt>
                  <dd className="text-earth/85">
                    <Rich text={v} />
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* The house */}
          <motion.div style={{ y: houseY }} className="relative z-10 order-1 -mx-4 lg:order-2 lg:col-span-8 lg:mx-0">
            <motion.div style={{ scale: zoom, transformOrigin: DOOR_ORIGIN }} data-cursor="flower">
              <CasitaHouse pointer={{ x: springX, y: springY }} open={open} onDoorClick={enter} />
            </motion.div>
            <Annotation arrow="down-left" arrowPosition="before" className="absolute -right-[2%] top-[15%] hidden md:flex" delay={2.6} rotate={-4}>
              a home, not a clinic
            </Annotation>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#story"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-earth/60 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
      >
        <span className="hand text-lg">begin the story</span>
        <span className="relative block h-10 w-px overflow-hidden bg-earth/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-burgundy"
            animate={{ y: ["-100%", "330%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>

      {/* Warm light that fills the screen as you pass through the doorway */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[90]"
        style={{
          opacity: glow,
          background: "radial-gradient(60% 60% at 50% 55%, #fff4dc 0%, #f6e3c4 45%, #e8d9c5 100%)",
          visibility: entering ? "visible" : "hidden",
        }}
      />
    </section>
  );
}
