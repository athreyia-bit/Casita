"use client";

import dynamic from "next/dynamic";

/** The 3D fixture lab, loaded in the browser only (WebGL has no server render). */
export const LabLoader = dynamic(() => import("./FixtureLab"), {
  ssr: false,
  loading: () => (
    <div className="flex aspect-[16/10] items-center justify-center rounded-sm bg-ink text-paper/70">
      <span className="hand text-xl">lighting the lamps…</span>
    </div>
  ),
});
