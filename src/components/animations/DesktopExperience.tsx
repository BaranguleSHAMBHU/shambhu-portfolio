"use client";

import dynamic from "next/dynamic";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useIdleReady } from "@/hooks/useIdleReady";

const MotionEngine = dynamic(() => import("./MotionEngine"), { ssr: false });

export default function DesktopExperience() {
  const desktop = useMediaQuery("(min-width: 1025px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const ready = useIdleReady(desktop, 200);
  return ready ? <MotionEngine /> : null;
}
