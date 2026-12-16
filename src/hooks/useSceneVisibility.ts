"use client";

import { useEffect, useState } from "react";

export function useSceneVisibility(element: HTMLElement | null, margin = "200px") {
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!element) return;
    let inView = false;
    function update() { setVisible(inView && !document.hidden); }
    const nearObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        nearObserver.disconnect();
      }
    }, { rootMargin: margin });
    const visibleObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    }, { threshold: 0.01 });
    nearObserver.observe(element);
    visibleObserver.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      nearObserver.disconnect();
      visibleObserver.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [element, margin]);
  return { near, visible };
}
