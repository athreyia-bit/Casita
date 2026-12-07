"use client";

import { AnimatePresence, LayoutGroup, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { visibleNav } from "@/content/site";
import { SmartImage } from "@/components/ui/SmartImage";
import { SoundToggle } from "@/components/sound/AmbientSound";
import { Logo } from "./Logo";

const ease = [0.22, 1, 0.36, 1] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 240 && !menuOpen);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <motion.header
        className={`site-header fixed inset-x-0 top-0 z-[70] transition-[background-color,color] duration-500 ${
          scrolled && !menuOpen ? "is-scrolled bg-gradient-to-b from-paper/95 via-paper/70 to-transparent" : ""
        }`}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease }}
      >
        <nav className="container-x flex h-16 items-center justify-between gap-4 md:h-20" aria-label="Chapters">
          <Link href="/" onClick={() => setMenuOpen(false)} aria-label="CASITA — home" className={`relative z-[70] shrink-0 ${menuOpen ? "text-paper" : ""} transition-colors`}>
            <Logo />
          </Link>

          {/* Floating chapter bar — the book's contents, always at hand */}
          <LayoutGroup id="chapters">
            <ul className="relative hidden items-center gap-0.5 rounded-full border border-ink/10 bg-paper/80 p-1 text-ink shadow-[0_10px_30px_-18px_rgba(43,27,24,0.45)] backdrop-blur-md lg:flex">
              {visibleNav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-baseline gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-medium tracking-wide transition-colors duration-300 xl:px-4 ${
                        active ? "text-paper" : "hover:bg-ink/[0.05]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="chapter-active"
                          className="absolute inset-0 -z-0 rounded-full bg-burgundy"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        />
                      )}
                      <span
                        className={`relative font-serif text-[12px] italic transition-transform duration-300 group-hover:-translate-y-0.5 ${
                          active ? "text-candle" : "text-burgundy/70"
                        }`}
                      >
                        {item.numeral}
                      </span>
                      <span className="relative">{item.label}</span>
                    </Link>
                    {/* what's inside, written in the margin */}
                    <span
                      aria-hidden
                      className="hand pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 -translate-y-1 whitespace-nowrap text-[15px] text-burgundy opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      {item.subtitle}
                    </span>
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>

          <div className="relative z-[70] flex items-center gap-1">
            <SoundToggle className={menuOpen ? "text-paper" : ""} />
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className={`flex h-11 items-center gap-3 pl-2 lg:hidden ${menuOpen ? "text-paper" : ""}`}
            >
              <span className="eyebrow">{menuOpen ? "Close" : "Contents"}</span>
              <span className="relative block h-3 w-7" aria-hidden>
                <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${menuOpen ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${menuOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu"
            className="fixed inset-0 z-[60] flex bg-ink text-paper"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="container-x flex flex-1 flex-col justify-between pb-8 pt-24 md:grid md:grid-cols-12 md:gap-10">
              <div className="md:col-span-7 md:self-center">
                <motion.p
                  className="hand mb-4 text-3xl text-candle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Contents
                </motion.p>
                <ul>
                  {visibleNav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, ease, delay: 0.25 + i * 0.06 }}
                    >
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                        onMouseEnter={() => setHovered(i)}
                        onFocus={() => setHovered(i)}
                        className="group grid grid-cols-[2.6rem_1fr] items-baseline gap-x-3 py-3 md:py-4"
                      >
                        <span className="font-serif text-lg italic text-candle">{item.numeral}</span>
                        <span className="flex items-baseline gap-3">
                          <span className="font-serif text-[clamp(1.9rem,6vw,3.6rem)] leading-none transition-transform duration-500 group-hover:translate-x-2">
                            {item.label}
                          </span>
                          <span aria-hidden className="mb-1.5 hidden flex-1 border-b border-dotted border-paper/25 sm:block" />
                          <span className="hidden font-serif text-sm italic text-paper/40 sm:block">{item.number}</span>
                        </span>
                        <span className="col-start-2 mt-1 text-xs tracking-wide text-paper/50">{item.subtitle}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="relative hidden md:col-span-4 md:col-start-9 md:block md:self-center">
                <div className="arch relative aspect-[3/4] overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={hovered}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease }}
                    >
                      <SmartImage media={visibleNav[hovered].cover} sizes="30vw" className="absolute inset-0" />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="mt-4 font-serif text-lg italic text-paper/70">{visibleNav[hovered].blurb}</p>
              </div>
              <p className="eyebrow text-paper/40 md:col-span-12">A family retreat & workshop centre</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
