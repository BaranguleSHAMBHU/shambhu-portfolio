"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function NavigationTools() {
  const progressRef = useRef<HTMLDivElement>(null);

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let frame = 0;

    function update() {
      const scrollTop = window.scrollY;

      const scrollableHeight = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );

      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, scrollTop / scrollableHeight))
          : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      setShowBackToTop(scrollTop > 600);
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });

    window.addEventListener("resize", scheduleUpdate);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;

    observer?.observe(document.body);

    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();

      window.removeEventListener("scroll", scheduleUpdate);

      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <>
      <div className="portfolio-scroll-progress" aria-hidden="true">
        <div ref={progressRef} />
      </div>

      {showBackToTop && (
        <a
          href="#home"
          className="portfolio-back-to-top"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={19} />
        </a>
      )}
    </>
  );
}
