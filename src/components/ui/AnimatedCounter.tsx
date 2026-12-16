"use client";

import { useEffect, useRef, useState } from "react";

type AnimatedCounterProps = {
  value: number | null | undefined;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

export default function AnimatedCounter({
  value,
  duration = 1400,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: AnimatedCounterProps) {
  const elementRef = useRef<HTMLSpanElement>(null);

  const [displayValue, setDisplayValue] = useState<number | null>(null);

  useEffect(() => {
    const element = elementRef.current;

    if (!element || typeof value !== "number" || !Number.isFinite(value)) {
      return;
    }

    const target = value;
    let animationFrame = 0;
    let started = false;
    let observer: IntersectionObserver | undefined;

    function animate() {
      if (started) return;

      started = true;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion || duration <= 0) {
        animationFrame = requestAnimationFrame(() => {
          setDisplayValue(target);
        });

        return;
      }

      let startTime: number | null = null;

      function update(timestamp: number) {
        if (startTime === null) {
          startTime = timestamp;
        }

        const progress = Math.min((timestamp - startTime) / duration, 1);

        // Ease-out cubic.
        const eased = 1 - Math.pow(1 - progress, 3);

        setDisplayValue(target * eased);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(update);
        } else {
          setDisplayValue(target);
        }
      }

      animationFrame = requestAnimationFrame(update);
    }

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            animate();
            observer?.disconnect();
          }
        },
        { threshold: 0.2 },
      );

      observer.observe(element);
    } else {
      animate();
    }

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value, duration]);

  if (typeof value !== "number" || !Number.isFinite(value)) {
    return <span className={className}>—</span>;
  }

  function format(number: number) {
    return (
      prefix +
      number.toLocaleString("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }) +
      suffix
    );
  }

  return (
    <span
      ref={elementRef}
      className={`animated-counter ${className}`}
      style={{
        fontVariantNumeric: "tabular-nums",
      }}
    >
      <span className="sr-only">{format(value)}</span>

      <span className="animated-counter-value" aria-hidden="true">
        {format(displayValue ?? value)}
      </span>
    </span>
  );
}
