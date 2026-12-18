#!/usr/bin/env node
/**
 * After `vite build`: make the single-page app work on a plain static host
 * such as GitHub Pages.
 *
 * - Copies `index.html` into a folder for every route (`module/m1/index.html`,
 *   `learn/m1/m1-l1/index.html`, …) so a reload or a shared link gets a real
 *   200 page instead of a 404.
 * - Writes `404.html` as the same shell for anything else, so the router can
 *   show its own “not found” page.
 * - Adds `.nojekyll` so GitHub Pages serves files as-is.
 */
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { modules } from "../src/content/index.ts";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, "dist");
const shell = join(dist, "index.html");

if (!existsSync(shell)) {
  console.error("[postbuild] dist/index.html is missing — did vite build run?");
  process.exit(1);
}

const routes = ["glossary", "progress"];
for (const module of modules) {
  routes.push(`module/${module.id}`, `quiz/${module.id}`);
  for (const lesson of module.lessons) routes.push(`learn/${module.id}/${lesson.id}`);
}

for (const route of routes) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(shell, join(dir, "index.html"));
}
copyFileSync(shell, join(dist, "404.html"));
writeFileSync(join(dist, ".nojekyll"), "");

console.log(`[postbuild] wrote ${routes.length} route pages + 404.html`);
