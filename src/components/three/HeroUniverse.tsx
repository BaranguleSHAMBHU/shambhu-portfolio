"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useState } from "react";
import type { ReactNode } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useIdleReady } from "@/hooks/useIdleReady";
import { useSceneVisibility } from "@/hooks/useSceneVisibility";

const ParticleUniverse = dynamic(() => import("./ParticleUniverse"), { ssr: false });

class HeroBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function HeroUniverse() {
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setFailed(true), []);
  const desktop = useMediaQuery("(min-width: 1025px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const { near, visible } = useSceneVisibility(element);
  const load = useIdleReady(desktop && near, 700);
  const show = load && ready && !failed;
  return (
    <div ref={setElement} className={`universe-visual${show ? " has-live" : ""}`}>
      <div className="universe-fallback" />
      {load && !failed && (
        <div className={`universe-live${show ? " ready" : ""}`}>
          <HeroBoundary onFailure={onFailure}>
            <ParticleUniverse active={visible} onReady={onReady} onFailure={onFailure} />
          </HeroBoundary>
        </div>
      )}
    </div>
  );
}
