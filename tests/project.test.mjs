import { fileURLToPath } from "node:url";
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
function read(name) { return fs.readFileSync(path.join(root, name), "utf8"); }
function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? files(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
}

test("navigation and command palette anchors exist in source", () => {
  const components = files(path.join(root, "src")).filter(file => file.endsWith(".tsx"));
  const all = components.map(file => fs.readFileSync(file, "utf8")).join("\n");
  const nav = read("src/components/navigation/SiteNavigation.tsx") + read("src/components/interactive/CommandPalette.tsx");
  for (const match of nav.matchAll(/\bid:\s*"([^"]+)"/g)) {
    assert.ok(all.includes(`id="${match[1]}"`), `Missing ${match[1]}`);
  }
});

test("public resume, portrait, social preview, and static hero are present", () => {
  for (const name of ["documents/Shambhu_Barangule_Resume.pdf", "images/profile/shambhu-profile.webp", "images/social-preview.png", "images/universe-static.svg"]) {
    assert.ok(fs.statSync(path.join(root, "public", name)).size > 0);
  }
});

test("no blocking loader or custom cursor is mounted; credentials are ignored", () => {
  const page = read("src/app/classic/page.tsx"), engine = read("src/components/animations/MotionEngine.tsx");
  assert.doesNotMatch(page, /className="loader"/);
  assert.doesNotMatch(engine, /motion-cursor|cursorRef/);
  assert.match(read(".gitignore"), /\.env\.\*/);
  assert.match(read(".env.example"), /^UPSTASH_REDIS_REST_TOKEN=$/m);
});

test("redesigned homepage ships every linked asset and navigation destination", () => {
  const html = read("public/portfolio/index.html");
  for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (target.startsWith("#")) assert.ok(html.includes('id="' + target.slice(1) + '"'), target);
    if (target.startsWith("/portfolio/")) assert.ok(fs.statSync(path.join(root, "public", target)).size > 0, target);
  }
  for (const route of ["classic", "recruiter"]) assert.ok(read("src/app/" + route + "/page.tsx"));
});
