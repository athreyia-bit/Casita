"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { LightboxProvider } from "@/components/gallery/Lightbox";
import { AmbientSoundProvider } from "@/components/sound/AmbientSound";
import { CustomCursor } from "./CustomCursor";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AmbientSoundProvider>
        <LightboxProvider>{children}</LightboxProvider>
        <CustomCursor />
      </AmbientSoundProvider>
    </MotionConfig>
  );
}
