"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function MotionEngine() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const root = document.querySelector<HTMLElement>(".portfolio");

    if (!root) return;

    const media = gsap.matchMedia();

    // =====================================
    // 01 — LENIS SMOOTH SCROLLING
    // =====================================

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        autoRaf: false,
        anchors: {
          offset: -100,
        },
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      lenis.on("scroll", ScrollTrigger.update);

      const update = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(update);

      return () => {
        gsap.ticker.remove(update);
        lenis.destroy();
      };
    });

    // =====================================
    // 02 — HORIZONTAL PROJECT SCROLLING
    // =====================================

    media.add(
      "(min-width: 1200px) and (min-height: 800px) and (prefers-reduced-motion: no-preference)",
      () => {
        const work = root.querySelector<HTMLElement>(".work-section");

        const viewport = root.querySelector<HTMLElement>(".project-viewport");

        const track = root.querySelector<HTMLElement>(".project-grid");

        if (!work || !viewport || !track) return;

        work.classList.add("cinematic-work");

        const distance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        if (distance() > 0) {
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",

            scrollTrigger: {
              trigger: work,
              start: "top top",
              end: () => `+=${distance() + 250}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 1,
            },
          });
        }

        return () => {
          work.classList.remove("cinematic-work");
        };
      },
    );

    // =====================================
    // 03 — CINEMATIC TEXT REVEALS
    // =====================================

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const headings = root.querySelectorAll<HTMLElement>(
        ".section-title, .section-description, .section-kicker",
      );

      headings.forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 45,
            opacity: 0.15,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",

            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      // Animated academic statistics

      gsap.fromTo(
        root.querySelectorAll(".stats-grid > div"),
        {
          y: 35,
          opacity: 0.2,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",

          scrollTrigger: {
            trigger: ".stats-grid",
            start: "top 90%",
            once: true,
          },
        },
      );
    });

    // =====================================
    // 04 — SCROLL-RESPONSIVE 3D UNIVERSE
    // =====================================

    media.add(
      "(min-width: 1025px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.to(".universe", {
          y: 140,
          ease: "none",

          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      },
    );

    // =====================================
    // 05 — INTERACTIVE CURSOR
    // =====================================

    media.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const cursor = cursorRef.current;

        if (!cursor) return;

        const controller = new AbortController();
        const signal = controller.signal;

        gsap.set(cursor, {
          xPercent: -50,
          yPercent: -50,
        });

        const moveX = gsap.quickTo(cursor, "x", {
          duration: 0.35,
          ease: "power3.out",
        });

        const moveY = gsap.quickTo(cursor, "y", {
          duration: 0.35,
          ease: "power3.out",
        });

        window.addEventListener(
          "pointermove",
          (event) => {
            if (event.pointerType !== "mouse") return;

            moveX(event.clientX);
            moveY(event.clientY);

            cursor.style.opacity = "1";

            const target = event.target;

            const interactive =
              target instanceof Element &&
              target.closest("a, button, .project-card");

            cursor.classList.toggle("cursor-active", Boolean(interactive));
          },
          { signal },
        );

        window.addEventListener(
          "pointerout",
          (event) => {
            if (!event.relatedTarget) {
              cursor.style.opacity = "0";
            }
          },
          { signal },
        );

        window.addEventListener(
          "blur",
          () => {
            cursor.style.opacity = "0";
          },
          { signal },
        );

        // =====================================
        // 06 — MAGNETIC BUTTONS
        // =====================================

        const buttons = root.querySelectorAll<HTMLElement>(
          ".primary-button, .secondary-button, .nav-cta",
        );

        buttons.forEach((button) => {
          button.addEventListener(
            "pointermove",
            (event) => {
              const rect = button.getBoundingClientRect();

              const x = event.clientX - rect.left - rect.width / 2;

              const y = event.clientY - rect.top - rect.height / 2;

              button.style.setProperty("--mag-x", `${x * 0.2}px`);

              button.style.setProperty("--mag-y", `${y * 0.2}px`);
            },
            { signal },
          );

          button.addEventListener(
            "pointerleave",
            () => {
              button.style.setProperty("--mag-x", "0px");
              button.style.setProperty("--mag-y", "0px");
            },
            { signal },
          );
        });

        // =====================================
        // 07 — 3D TILT AND SPOTLIGHT CARDS
        // =====================================

        const cards = root.querySelectorAll<HTMLElement>(".project-card");

        cards.forEach((card) => {
          card.addEventListener(
            "pointermove",
            (event) => {
              const rect = card.getBoundingClientRect();

              const x = event.clientX - rect.left;
              const y = event.clientY - rect.top;

              const rotateX = ((y - rect.height / 2) / rect.height) * -12;

              const rotateY = ((x - rect.width / 2) / rect.width) * 12;

              card.style.setProperty("--tilt-x", `${rotateX}deg`);

              card.style.setProperty("--tilt-y", `${rotateY}deg`);

              card.style.setProperty("--mouse-x", `${x}px`);

              card.style.setProperty("--mouse-y", `${y}px`);
            },
            { signal },
          );

          card.addEventListener(
            "pointerleave",
            () => {
              card.style.setProperty("--tilt-x", "0deg");
              card.style.setProperty("--tilt-y", "0deg");
            },
            { signal },
          );
        });

        return () => {
          controller.abort();

          cursor.style.opacity = "0";
          cursor.classList.remove("cursor-active");

          buttons.forEach((button) => {
            button.style.removeProperty("--mag-x");
            button.style.removeProperty("--mag-y");
          });

          cards.forEach((card) => {
            card.style.removeProperty("--tilt-x");
            card.style.removeProperty("--tilt-y");
            card.style.removeProperty("--mouse-x");
            card.style.removeProperty("--mouse-y");
          });
        };
      },
    );

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    return () => {
      media.revert();
    };
  }, []);

  return (
    <div ref={cursorRef} className="motion-cursor" aria-hidden="true">
      <div className="motion-cursor-ring" />
    </div>
  );
}
