"use client";

import { useEffect, useMemo, useRef } from "react";

type AnimatedCounterProps = {
  value: number | null | undefined;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

export default function AnimatedCounter({
  value, duration = 1400, decimals = 0, prefix = "", suffix = "", className = "",
}: AnimatedCounterProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const visibleRef = useRef<HTMLSpanElement>(null);
  const formatter = useMemo(() => new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }), [decimals]);
  const valid = typeof value === "number" && Number.isFinite(value);
  const formatted = valid ? prefix + formatter.format(value) + suffix : "—";

  useEffect(() => {
    const element = elementRef.current;
    const output = visibleRef.current;
    if (!element || !output || typeof value !== "number" || !Number.isFinite(value)) return;
    const target = value;
    output.textContent = formatted;
    const format = (number: number) => prefix + formatter.format(number) + suffix;
    // Keep actual values visible immediately, and skip decorative animations on mobile.
    if (duration <= 0 || !window.matchMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
      output.textContent = format(target);
      return;
    }
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    function animate() {
      const start = performance.now();
      const length = Math.min(duration, 850);
      function update(now: number) {
        const progress = Math.min(1, (now - start) / length);
        if (output) output.textContent = format(target * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(update);
      }
      frame = requestAnimationFrame(update);
    }
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer?.disconnect();
          animate();
        }
      }, { threshold: 0.2 });
      observer.observe(element);
    } else {
      output.textContent = format(target);
    }
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration, formatter, prefix, suffix, formatted]);

  return (
    <span ref={elementRef} className={`animated-counter ${className}`}>
      <span className="sr-only">{formatted}</span>
      <span ref={visibleRef} className="animated-counter-value" aria-hidden="true">{formatted}</span>
    </span>
  );
}
