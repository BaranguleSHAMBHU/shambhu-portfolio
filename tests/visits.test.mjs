import { fileURLToPath } from "node:url";
import test from "node:test";
import assert from "node:assert/strict";
import ts from "typescript";
import fs from "node:fs";

function setup({ fail = false } = {}) {
  const totals = new Map(), seen = new Set();
  const Redis = { fromEnv() {
    if (fail) throw Error("offline");
    return {
      async get(key) { return totals.get(key) ?? null; },
      async eval(script, [total, id], [ttl]) {
        assert.match(script, /redis\.call\("INCR", KEYS\[1\]\)/);
        assert.equal(ttl, 172800);
        const count = totals.get(total) ?? 0;
        if (seen.has(id)) return [count, 0];
        seen.add(id); totals.set(total, count + 1);
        return [count + 1, 1];
      },
    };
  }};
  const source = fs.readFileSync(fileURLToPath(new URL("../src/app/api/visits/route.ts", import.meta.url)), "utf8");
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const mockedModule = { exports: {} };
  const requireMock = name => {
    if (name === "next/server") return {
      NextResponse: { json: (body, options) => Response.json(body, options) },
      connection: async () => {},
    };
    if (name === "@upstash/redis") return { Redis };
    throw Error(name);
  };
  new Function("require", "module", "exports", js)(requireMock, mockedModule, mockedModule.exports);
  return mockedModule.exports;
}

const id = "123e4567-e89b-42d3-a456-426614174000";
function req(body, headers = {}) {
  return new Request("http://localhost:3000/api/visits", {
    method: "POST", headers: { "content-type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

test("first visit increments; repeated and uppercase UUID do not", async () => {
  const api = setup();
  assert.deepEqual(await (await api.GET()).json(), { count: 0, available: true });
  assert.deepEqual(await (await api.POST(req({ visitorId: id }))).json(), { count: 1, counted: true, available: true });
  assert.deepEqual(await (await api.POST(req({ visitorId: id.toUpperCase() }))).json(), { count: 1, counted: false, available: true });
  const response = await api.GET();
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { count: 1, available: true });
});

test("another valid browser identifier increments", async () => {
  const api = setup();
  await api.POST(req({ visitorId: id }));
  assert.equal((await (await api.POST(req({ visitorId: "223e4567-e89b-42d3-a456-426614174000" }))).json()).count, 2);
});

test("invalid, oversized, non-JSON and cross-site requests are rejected", async () => {
  const api = setup();
  assert.equal((await api.POST(req("{"))).status, 400);
  assert.equal((await api.POST(req({ visitorId: "wrong" }))).status, 400);
  assert.equal((await api.POST(req({ visitorId: id, padding: "x".repeat(1100) }))).status, 413);
  assert.equal((await api.POST(req({ visitorId: id }, { "content-type": "text/plain" }))).status, 415);
  assert.equal((await api.POST(req({ visitorId: id }, { "sec-fetch-site": "cross-site" }))).status, 403);
});

test("Redis failure returns unavailable rather than a fake number", async () => {
  const api = setup({ fail: true });
  const old = console.error;
  console.error = () => {};
  try {
    const response = await api.GET();
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { count: null, available: false });
    assert.equal((await api.POST(req({ visitorId: id }))).status, 503);
  } finally { console.error = old; }
});
