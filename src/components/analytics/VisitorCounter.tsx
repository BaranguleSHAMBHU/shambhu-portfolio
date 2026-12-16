"use client";

import { useEffect, useState } from "react";

import { Globe, Database } from "lucide-react";

import AnimatedCounter from "@/components/ui/AnimatedCounter";

const STORAGE_KEY = "shambhu-portfolio-visit";

type VisitResponse = {
  count: number | null;
  counted?: boolean;
  available: boolean;
};

type StoredVisit = {
  date: string;
  id: string;
};

/* =========================================
   DAILY BROWSER IDENTIFIER
========================================= */

function getVisitorId(): string | null {
  try {
    const today = new Date().toISOString().slice(0, 10);

    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      try {
        const previous = JSON.parse(stored) as StoredVisit | null;
        if (previous?.date === today && typeof previous.id === "string" &&
          /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(previous.id)) {
          return previous.id;
        }
      } catch { /* Replace invalid stored data. */ }
    }

    const id = crypto.randomUUID();

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        date: today,
        id,
      }),
    );

    return id;
  } catch {
    // Read the total without registering a visit
    // if browser storage is unavailable.

    return null;
  }
}

/* =========================================
   VISITOR COUNTER COMPONENT
========================================= */

export default function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  const [status, setStatus] = useState<"loading" | "connected" | "unavailable">(
    "loading",
  );

  useEffect(() => {
    const controller = new AbortController();

    async function registerVisit() {
      try {
        const visitorId = getVisitorId();

        const response = await fetch(
          "/api/visits",
          visitorId
            ? {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  visitorId,
                }),
                cache: "no-store",
                signal: controller.signal,
              }
            : {
                method: "GET",
                cache: "no-store",
                signal: controller.signal,
              },
        );

        if (!response.ok) {
          throw new Error("Counter unavailable");
        }

        const data = (await response.json()) as VisitResponse;

        if (controller.signal.aborted) return;

        if (!data.available || typeof data.count !== "number") {
          throw new Error("Invalid visitor data");
        }

        setCount(data.count);
        setStatus("connected");
      } catch {
        if (!controller.signal.aborted) {
          setStatus("unavailable");
        }
      }
    }

    // Let the initial page paint before performing analytics I/O.
    const timer = window.setTimeout(() => void registerVisit(), 350);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return (
    <div className="visitor-counter" aria-label="Portfolio visitor statistics">
      <div className="visitor-counter-main">
        <div className="visitor-globe">
          <Globe size={27} strokeWidth={1.5} />
        </div>

        <div className="visitor-counter-info">
          <span className="visitor-counter-label">GLOBAL PORTFOLIO VISITS</span>

          <strong className="visitor-counter-value" aria-live="polite">
            {status === "loading" ? (
              <span className="visitor-skeleton">------</span>
            ) : status === "unavailable" ? (
              <span>—</span>
            ) : (
              <AnimatedCounter value={count} duration={1800} />
            )}
          </strong>
        </div>
      </div>

      <div className="visitor-counter-details">
        <div className="visitor-counter-status">
          <span className={`visitor-status-dot ${status}`} />

          {status === "connected"
            ? "CONNECTED"
            : status === "loading"
              ? "CONNECTING"
              : "TEMPORARILY UNAVAILABLE"}
        </div>

        <div className="visitor-counter-engine">
          <Database size={13} />
          REDIS POWERED
        </div>

        <p>Recorded browser visits, normally counted once per UTC day.</p>
      </div>
    </div>
  );
}
