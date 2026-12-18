import { m1 } from "./m1.ts";
import { m2 } from "./m2.ts";
import { m3 } from "./m3.ts";
import { m4 } from "./m4.ts";
import { m5 } from "./m5.ts";
import type { Ethic, Lesson, Module } from "./types.ts";

export const COURSE_TITLE = "Permaculture: What the Heck Is It Anyway?";
export const COURSE_SHORT = "What the Heck?";

/** Four out of five. Same bar as Understory’s 80%. */
export const PASS_RATIO = 0.8;

/** Comfortable reading speed for instructional text. */
const WORDS_PER_MINUTE = 200;

export const modules: Module[] = [m1, m2, m3, m4, m5];

export const ethicCopy: Record<Ethic, { label: string; line: string }> = {
  earth: { label: "Earth care", line: "Look after the soil, water and everything living." },
  people: { label: "People care", line: "Look after people — including you." },
  fair: { label: "Fair share", line: "Set limits, and pass the surplus on." },
};

export function getModule(id: string) {
  return modules.find((m) => m.id === id);
}

export function getLesson(moduleId: string, lessonId: string) {
  const module = getModule(moduleId);
  const index = module ? module.lessons.findIndex((l) => l.id === lessonId) : -1;
  if (!module || index < 0) return undefined;
  return { module, lesson: module.lessons[index], index };
}

export function nextModule(module: Module) {
  return modules.find((m) => m.n === module.n + 1);
}

export function lessonWords(lesson: Lesson) {
  const text = [lesson.blurb, lesson.gist, ...lesson.sections.flatMap((s) => [s.title, s.text])].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

export function lessonMinutes(lesson: Lesson) {
  return Math.max(1, Math.round(lessonWords(lesson) / WORDS_PER_MINUTE));
}

export function courseMinutes() {
  return modules.reduce((sum, m) => sum + m.lessons.reduce((s, l) => s + lessonMinutes(l), 0), 0);
}

export type { Ethic, GlossaryEntry, Lesson, Module, Principle, Question, Section } from "./types.ts";
export { glossary, principles } from "./glossary.ts";
