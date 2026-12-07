"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { userGroups } from "@/content/home";
import { SmartImage } from "@/components/ui/SmartImage";
import { Rich } from "@/components/ui/Rich";

const ease = [0.22, 1, 0.36, 1] as const;

/** Interactive user-group index: hover or tap a group to see its profile. */
export function UserGroups() {
  const [active, setActive] = useState(0);
  const g = userGroups[active];

  return (
    <div className="grid gap-10 md:grid-cols-12">
      <ul className="md:col-span-6" role="tablist" aria-label="User groups">
        {userGroups.map((u, i) => {
          const on = i === active;
          return (
            <li key={u.name} className="border-b border-ink/15 first:border-t">
              <button
                role="tab"
                aria-selected={on}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group flex w-full items-baseline gap-5 py-5 text-left md:py-6"
              >
                <span className={`font-serif text-sm italic transition-colors ${on ? "text-burgundy" : "text-earth/40"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-serif text-[clamp(1.8rem,3.6vw,3.2rem)] leading-none transition-all duration-500 ${
                    on ? "translate-x-2 text-ink" : "text-ink/35 group-hover:text-ink/70"
                  }`}
                >
                  {u.name}
                </span>
                <span className="ml-auto hidden text-sm text-earth/60 sm:block">
                  <Rich text={u.age} />
                </span>
              </button>
              {/* Mobile: details open inline */}
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    className="overflow-hidden md:hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease }}
                  >
                    <div className="grid grid-cols-[96px_1fr] gap-4 pb-6">
                      <div className="arch relative aspect-[3/4] overflow-hidden">
                        <SmartImage media={u.image} sizes="96px" className="absolute inset-0" />
                      </div>
                      <p className="text-sm leading-relaxed text-earth/80">
                        <Rich text={u.needs} />
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      <div className="relative hidden md:col-span-5 md:col-start-8 md:block" role="tabpanel" aria-live="polite">
        <div className="sticky top-28">
          <div className="arch relative aspect-[4/5] overflow-hidden">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease }}
              >
                <SmartImage media={g.image} sizes="40vw" className="absolute inset-0" />
              </motion.div>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="mt-6"
            >
              <p className="eyebrow text-burgundy">{g.name}</p>
              <p className="mt-3 max-w-md leading-relaxed text-earth/80">
                <Rich text={g.needs} />
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
