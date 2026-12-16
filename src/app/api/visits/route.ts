import { NextResponse, connection } from "next/server";
import { Redis } from "@upstash/redis";

const VISIT_TTL = 60 * 60 * 48;

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/* =========================================
   ATOMIC VISITOR COUNTER
========================================= */

const VISIT_SCRIPT = `
  local registered = redis.call(
    "SET",
    KEYS[2],
    "1",
    "NX",
    "EX",
    ARGV[1]
  )

  if registered then
    local count = redis.call("INCR", KEYS[1])
    return {count, 1}
  end

  local count = tonumber(
    redis.call("GET", KEYS[1]) or "0"
  )

  return {count, 0}
`;

function getNamespace() {
  return process.env.VISITS_NAMESPACE === "production"
    ? "production"
    : "development";
}

function getCounterKey() {
  return `portfolio:${getNamespace()}:visits:total`;
}

function json(data: Record<string, unknown>, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

/* =========================================
   GET — READ CURRENT VISIT COUNT
========================================= */

export async function GET() {
  await connection();

  try {
    const redis = Redis.fromEnv();

    const count = await redis.get<number>(getCounterKey());

    return json({
      count: count ?? 0,
      available: true,
    });
  } catch (error) {
    console.error(
      "Unable to retrieve visitor count:",
      error instanceof Error ? error.name : "Unknown error",
    );

    return json(
      {
        count: null,
        available: false,
      },
      503,
    );
  }
}

/* =========================================
   POST — REGISTER A VISIT
========================================= */

export async function POST(request: Request) {
  try {
    // Reject normal cross-site browser requests.

    if (request.headers.get("sec-fetch-site") === "cross-site") {
      return json({ error: "Cross-site request rejected" }, 403);
    }

    if (!request.headers.get("content-type")?.includes("application/json")) {
      return json({ error: "JSON request required" }, 415);
    }

    const length = Number(request.headers.get("content-length") ?? 0);
    if (length > 1024) return json({ error: "Request too large" }, 413);

    let body: unknown;

    try {
      const reader = request.body?.getReader();
      if (!reader) return json({ error: "Invalid JSON" }, 400);
      const decoder = new TextDecoder();
      let raw = "";
      let bytes = 0;
      try {
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          bytes += value.byteLength;
          if (bytes > 1024) {
            await reader.cancel();
            return json({ error: "Request too large" }, 413);
          }
          raw += decoder.decode(value, { stream: true });
        }
        raw += decoder.decode();
      } finally {
        reader.releaseLock();
      }
      body = JSON.parse(raw);
    } catch {
      return json({ error: "Invalid JSON" }, 400);
    }

    if (
      !body ||
      typeof body !== "object" ||
      !("visitorId" in body) ||
      typeof body.visitorId !== "string" ||
      !UUID_PATTERN.test(body.visitorId)
    ) {
      return json({ error: "Invalid visitor identifier" }, 400);
    }

    const visitorId = body.visitorId.toLowerCase();

    const today = new Date().toISOString().slice(0, 10);

    const totalKey = getCounterKey();

    const visitorKey = `portfolio:${getNamespace()}:seen:${today}:${visitorId}`;

    const redis = Redis.fromEnv();

    const result = await redis.eval(
      VISIT_SCRIPT,
      [totalKey, visitorKey],
      [VISIT_TTL],
    );

    if (!Array.isArray(result) || result.length !== 2) {
      throw new Error("Unexpected Redis response");
    }

    const count = Number(result[0]);
    const counted = Number(result[1]) === 1;

    if (!Number.isSafeInteger(count) || count < 0) {
      throw new Error("Invalid counter value");
    }

    return json({
      count,
      counted,
      available: true,
    });
  } catch (error) {
    console.error(
      "Unable to register portfolio visit:",
      error instanceof Error ? error.name : "Unknown error",
    );

    return json(
      {
        count: null,
        available: false,
      },
      503,
    );
  }
}
