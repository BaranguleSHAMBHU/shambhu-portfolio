"use client";

import { useEffect } from "react";

export default function MotionEngine() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".portfolio");
    if (!root) return;
    const controller = new AbortController();
    const { signal } = controller;
    const cards = root.querySelectorAll<HTMLElement>(".project-card");
    const buttons = root.querySelectorAll<HTMLElement>(".primary-button, .secondary-button, .nav-cta");
    let frame = 0;
    let pending: (() => void) | null = null;
    function schedule(callback: () => void) {
      pending = callback;
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        pending?.();
        pending = null;
      });
    }
    function cancel() {
      cancelAnimationFrame(frame);
      frame = 0;
      pending = null;
    }
    buttons.forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const { clientX, clientY } = event;
        schedule(() => {
          const rect = button.getBoundingClientRect();
          button.style.setProperty("--mag-x", `${Math.max(-5, Math.min(5, (clientX - rect.left - rect.width / 2) * 0.08))}px`);
          button.style.setProperty("--mag-y", `${Math.max(-4, Math.min(4, (clientY - rect.top - rect.height / 2) * 0.08))}px`);
        });
      }, { signal, passive: true });
      button.addEventListener("pointerleave", () => {
        cancel();
        button.style.removeProperty("--mag-x");
        button.style.removeProperty("--mag-y");
      }, { signal });
    });
    cards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const { clientX, clientY } = event;
        schedule(() => {
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const x = clientX - rect.left;
          const y = clientY - rect.top;
          card.style.setProperty("--tilt-x", `${((y / rect.height) - 0.5) * -5}deg`);
          card.style.setProperty("--tilt-y", `${((x / rect.width) - 0.5) * 5}deg`);
          card.style.setProperty("--mouse-x", `${x}px`);
          card.style.setProperty("--mouse-y", `${y}px`);
        });
      }, { signal, passive: true });
      card.addEventListener("pointerleave", () => {
        cancel();
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
        card.style.removeProperty("--mouse-x");
        card.style.removeProperty("--mouse-y");
      }, { signal });
    });
    // Reveal accents with compositor-only animations, without hiding content before JS.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        // Do not animate currently visible content on late initialization.
        target.classList.add("section-entered");
      });
    }, { threshold: 0.1 });
    root.querySelectorAll(".section-title").forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight) observer.observe(element);
    });
    return () => {
      controller.abort();
      observer.disconnect();
      cancel();
      [...buttons, ...cards].forEach((element) => {
        for (const key of ["--mag-x", "--mag-y", "--tilt-x", "--tilt-y", "--mouse-x", "--mouse-y"]) element.style.removeProperty(key);
      });
    };
  }, []);
  return null;
}
