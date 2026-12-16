"use client";

import { useEffect, useState } from "react";

export function useIdleReady(enabled: boolean, delay = 500) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!enabled || ready) return;
    let timer = 0;
    let idle = 0;
    function schedule() {
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) {
          idle = window.requestIdleCallback(() => setReady(true), { timeout: 2000 });
        } else {
          setReady(true);
        }
      }, delay);
    }
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      window.clearTimeout(timer);
      if (idle && "cancelIdleCallback" in window) window.cancelIdleCallback(idle);
    };
  }, [enabled, delay, ready]);
  return enabled && ready;
}
