"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Media } from "@/content/types";
import { Rich } from "@/components/ui/Rich";

type LightboxState = { items: Media[]; index: number } | null;
type Ctx = { open: (items: Media[], index?: number) => void };

const LightboxContext = createContext<Ctx>({ open: () => {} });
export const useLightbox = () => useContext(LightboxContext);

/**
 * One lightbox for the whole site. Any component can call
 * `useLightbox().open(items, index)` with an array of Media.
 * Keyboard: ← → to browse, +/− to zoom, Esc to close. Swipe on touch.
 */
export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LightboxState>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((items: Media[], index = 0) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setState({ items, index });
  }, []);
  const close = useCallback(() => {
    setState(null);
    lastFocus.current?.focus?.();
  }, []);

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      <AnimatePresence>{state && <LightboxView key="lb" state={state} setState={setState} close={close} />}</AnimatePresence>
    </LightboxContext.Provider>
  );
}

function LightboxView({
  state,
  setState,
  close,
}: {
  state: NonNullable<LightboxState>;
  setState: (s: LightboxState) => void;
  close: () => void;
}) {
  const { items, index } = state;
  const [dir, setDir] = useState(0);
  const [zoom, setZoom] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const isDrawing = item.src.endsWith(".svg");

  const go = useCallback(
    (d: number) => {
      if (items.length < 2) return;
      setDir(d);
      setZoom(1);
      setState({ items, index: (index + d + items.length) % items.length });
    },
    [items, index, setState],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(3, z + 0.5));
      if (e.key === "-") setZoom((z) => Math.max(1, z - 0.5));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, close]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${item.alt}`}
      className="fixed inset-0 z-[100] flex flex-col bg-ink/95 text-paper backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 md:px-8 md:py-5">
        <span className="eyebrow text-paper/60">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-1">
          <IconBtn label="Zoom out" onClick={() => setZoom((z) => Math.max(1, z - 0.5))} disabled={zoom <= 1}>
            <Minus size={18} />
          </IconBtn>
          <span className="w-12 text-center text-xs tabular-nums text-paper/60">{Math.round(zoom * 100)}%</span>
          <IconBtn label="Zoom in" onClick={() => setZoom((z) => Math.min(3, z + 0.5))} disabled={zoom >= 3}>
            <Plus size={18} />
          </IconBtn>
          <button
            ref={closeRef}
            onClick={close}
            aria-label="Close viewer"
            className="ml-3 flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 transition hover:bg-paper hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Stage */}
      <div className="relative flex-1 overflow-hidden" onClick={(e) => e.target === e.currentTarget && close()}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={item.src + index}
            custom={dir}
            className="absolute inset-0 flex items-center justify-center px-4 md:px-24"
            initial={{ opacity: 0, x: dir * 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -80 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            drag={zoom === 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) go(1);
              else if (info.offset.x > 80) go(-1);
            }}
          >
            <motion.div
              className={`relative h-full w-full ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
              animate={{ scale: zoom }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              drag={zoom > 1}
              dragMomentum={false}
              onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="100vw"
                quality={90}
                unoptimized={isDrawing}
                className={`pointer-events-none object-contain select-none ${isDrawing ? "rounded-sm bg-paper" : ""}`}
                draggable={false}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {items.length > 1 && (
          <>
            <NavArrow side="left" onClick={() => go(-1)} />
            <NavArrow side="right" onClick={() => go(1)} />
          </>
        )}
      </div>

      {/* Caption + thumbnails */}
      <div className="flex flex-col gap-3 px-4 pb-4 pt-3 md:flex-row md:items-end md:justify-between md:px-8 md:pb-6">
        <p className="max-w-xl font-serif text-lg italic text-paper/85 md:text-xl">
          <Rich text={item.caption ?? item.alt} />
        </p>
        {items.length > 1 && (
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {items.map((m, i) => (
              <button
                key={m.src + i}
                onClick={() => {
                  setDir(i > index ? 1 : -1);
                  setZoom(1);
                  setState({ items, index: i });
                }}
                aria-label={`View image ${i + 1}`}
                aria-current={i === index}
                className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-sm transition ${i === index ? "opacity-100 ring-1 ring-candle" : "opacity-40 hover:opacity-80"}`}
              >
                <Image src={m.src} alt="" fill sizes="64px" unoptimized={m.src.endsWith(".svg")} className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        Image {index + 1} of {items.length}: {item.alt}
      </p>
    </motion.div>
  );
}

function IconBtn({ children, label, onClick, disabled }: { children: ReactNode; label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-paper/10 disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function NavArrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={side === "left" ? "Previous image" : "Next image"}
      className={`absolute top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-paper/25 bg-ink/40 backdrop-blur transition hover:bg-paper hover:text-ink md:flex ${
        side === "left" ? "left-6" : "right-6"
      }`}
    >
      {side === "left" ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
    </button>
  );
}
