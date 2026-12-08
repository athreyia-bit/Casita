"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { Annotation } from "@/components/illustration/Annotation";
import { Botanical } from "@/components/illustration/Botanical";
import { familyClip } from "@/content/encanto";

/* The parts of the YouTube IFrame Player API used here */
type YTPlayer = {
  getCurrentTime(): number;
  cueVideoById(o: { videoId: string; startSeconds?: number; endSeconds?: number }): void;
  destroy(): void;
};
type YTNamespace = {
  Player: new (
    el: HTMLElement,
    o: {
      host?: string;
      videoId: string;
      width?: string;
      height?: string;
      playerVars?: Record<string, number | string>;
      events?: { onStateChange?: (e: { data: number; target: YTPlayer }) => void };
    },
  ) => YTPlayer;
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const PLAYING = 1;
const ENDED = 0;

/** Loads the official IFrame Player API once and resolves when it is ready. */
function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve(window.YT!);
    };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      document.head.appendChild(tag);
    }
  });
}

/**
 * "A family, in all its colours" — the official "The Family Madrigal"
 * video, embedded with YouTube's own player and limited to 00:00–01:17.
 * The player is created when the section comes near the viewport; it
 * never autoplays. Playback is stopped at 01:17 both by the player's
 * `end` setting and by a check that also catches seeking past it.
 */
export function FamilyClip() {
  const c = familyClip;
  const frameRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near || !mountRef.current) return;
    let player: YTPlayer | null = null;
    let timer: number | undefined;
    let cancelled = false;

    const backToStart = (p: YTPlayer) => {
      window.clearInterval(timer);
      p.cueVideoById({ videoId: c.videoId, startSeconds: c.start, endSeconds: c.end });
      setFinished(true);
    };

    const mount = mountRef.current;
    const target = document.createElement("div");
    mount.appendChild(target);

    loadYouTubeApi().then((YT) => {
      if (cancelled) return;
      player = new YT.Player(target, {
        host: "https://www.youtube-nocookie.com",
        videoId: c.videoId,
        width: "100%",
        height: "100%",
        playerVars: { start: c.start, end: c.end, rel: 0, playsinline: 1, controls: 1 },
        events: {
          onStateChange: (e) => {
            window.clearInterval(timer);
            if (e.data === PLAYING) {
              setFinished(false);
              timer = window.setInterval(() => {
                if (e.target.getCurrentTime() >= c.end) backToStart(e.target);
              }, 250);
            } else if (e.data === ENDED) {
              backToStart(e.target);
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      player?.destroy();
      mount.replaceChildren();
    };
  }, [near, c.videoId, c.start, c.end]);

  return (
    <section id="family-madrigal" className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <Botanical kind="bougainvillea" seed={8} className="absolute -left-8 bottom-6 hidden w-36 opacity-90 md:block" />
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow text-burgundy">{c.eyebrow}</p>
            <RevealText text={c.title} as="h2" className="mt-5 text-[clamp(2.3rem,4.8vw,4.4rem)] leading-[0.98]" />
          </div>
          <Reveal delay={0.2} className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="leading-relaxed text-earth/80">{c.body}</p>
          </Reveal>
        </div>

        {/* the film clipping */}
        <Reveal className="relative mx-auto mt-14 max-w-5xl md:mt-20">
          <div ref={frameRef} className="print relative p-2.5! pb-3! sm:p-4! sm:pb-4!">
            <span aria-hidden className="tape z-10 -top-3 left-10 -rotate-6" />
            <span aria-hidden className="tape z-10 -top-3 right-10 rotate-6" />
            <div className="relative aspect-video overflow-hidden bg-ink">
              {!near && (
                <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_50%_45%,#5a3a33,#2b1b18)]">
                  <span className="hand text-xl text-paper/70">loading the film…</span>
                </div>
              )}
              <div ref={mountRef} className="absolute inset-0 [&_iframe]:absolute [&_iframe]:inset-0 [&_iframe]:h-full [&_iframe]:w-full" />
            </div>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1 sm:mt-4 sm:px-2">
              <p className="hand text-lg leading-tight text-ink/80 sm:text-xl">{c.caption}</p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-earth/55" aria-live="polite">
                {finished ? "Clip ended at 01:17 · press play to watch again" : "Official video · YouTube"}
              </p>
            </div>
          </div>
          <Annotation arrow="up-left" arrowPosition="before" className="absolute -bottom-14 right-2 md:-right-4" rotate={-3} delay={0.4}>
            {c.note}
          </Annotation>
        </Reveal>
      </div>
    </section>
  );
}
