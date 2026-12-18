#!/usr/bin/env node
/**
 * `npm run check:content` — structural checks on the course content.
 *
 * Five modules, three lessons each, and a five-question quiz per module in
 * Understory's format ({ q, choices[4], a, why }). Also flags things that
 * make a quiz too easy to game, like the same answer position every time.
 */
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { glossary, lessonMinutes, modules } from "../src/content/index.ts";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const errors = [];
const warnings = [];
const ids = new Set();

function unique(id, where) {
  if (ids.has(id)) errors.push(`${where}: duplicate id “${id}”`);
  ids.add(id);
}

if (modules.length !== 5) errors.push(`expected 5 modules, found ${modules.length}`);

modules.forEach((module, i) => {
  const where = `module ${module.id}`;
  unique(module.id, where);
  if (module.n !== i + 1) errors.push(`${where}: n is ${module.n}, expected ${i + 1}`);
  if (!existsSync(join(root, "public", module.image))) errors.push(`${where}: missing image ${module.image}`);
  if (!module.imageAlt.trim()) errors.push(`${where}: image needs alt text`);
  if (module.lessons.length !== 3) errors.push(`${where}: expected 3 lessons, found ${module.lessons.length}`);

  for (const lesson of module.lessons) {
    const lw = `${where} › ${lesson.id}`;
    unique(lesson.id, lw);
    if (!lesson.id.startsWith(`${module.id}-`)) errors.push(`${lw}: id should start with ${module.id}-`);
    if (lesson.sections.length < 3) errors.push(`${lw}: needs at least 3 sections`);
    if (!lesson.gist.trim()) errors.push(`${lw}: missing gist`);
    for (const section of lesson.sections) {
      const words = section.text.split(/\s+/).length;
      if (words > 140) warnings.push(`${lw} › “${section.title}”: ${words} words — consider trimming`);
    }
  }

  if (module.quiz.length !== 5) errors.push(`${where}: expected 5 quiz questions, found ${module.quiz.length}`);
  const positions = new Map();
  module.quiz.forEach((question, qi) => {
    const qw = `${where} › Q${qi + 1}`;
    if (question.choices.length !== 4) errors.push(`${qw}: expected 4 choices, found ${question.choices.length}`);
    if (new Set(question.choices).size !== question.choices.length) errors.push(`${qw}: duplicate choices`);
    if (!Number.isInteger(question.a) || question.a < 0 || question.a >= question.choices.length) {
      errors.push(`${qw}: answer index ${question.a} is out of range`);
    }
    if (!question.why.trim()) errors.push(`${qw}: missing explanation`);
    positions.set(question.a, (positions.get(question.a) ?? 0) + 1);
  });
  for (const [position, count] of positions) {
    if (count >= 3) warnings.push(`${where}: ${count} answers sit at position ${"ABCD"[position]}`);
  }
});

for (const entry of glossary) {
  if (entry.module && !modules.some((m) => m.id === entry.module)) {
    errors.push(`glossary “${entry.term}” points at missing module ${entry.module}`);
  }
}

const lessons = modules.flatMap((m) => m.lessons);
const minutes = lessons.reduce((sum, l) => sum + lessonMinutes(l), 0);
console.log(
  `[content] ${modules.length} modules · ${lessons.length} lessons · ${modules.reduce((s, m) => s + m.quiz.length, 0)} quiz questions · ${glossary.length} glossary terms · ~${minutes} min reading`,
);
for (const warning of warnings) console.warn(`  warn: ${warning}`);
if (errors.length) {
  for (const error of errors) console.error(`  error: ${error}`);
  process.exit(1);
}
console.log("[content] ok");
