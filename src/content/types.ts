/**
 * Course content types.
 *
 * The quiz `Question` shape is the same one Understory uses:
 * a prompt, four choices, the index of the right one, and a "why" that is
 * shown after the learner marks their answers.
 *
 * Content files only use `import type` and `.ts` import paths, so the build
 * scripts can load them with Node's built-in type stripping.
 */

export type Ethic = "earth" | "people" | "fair";

export type Section = {
  title: string;
  text: string;
};

export type Lesson = {
  id: string;
  title: string;
  blurb: string;
  ethics: Ethic[];
  sections: Section[];
  /** One sentence to remember if you forget everything else. */
  gist: string;
};

export type Question = {
  q: string;
  choices: string[];
  /** Index into `choices` of the correct answer. */
  a: number;
  why: string;
};

export type Module = {
  id: string;
  n: number;
  title: string;
  tagline: string;
  summary: string;
  /** Holmgren principles this module touches, by number (1–12). */
  principles: number[];
  image: string;
  imageAlt: string;
  tryThis: { title: string; text: string };
  lessons: Lesson[];
  quiz: Question[];
};

export type GlossaryEntry = {
  term: string;
  definition: string;
  /** Module id where the idea is taught, if it is. */
  module?: string;
};

export type Principle = {
  n: number;
  name: string;
  plain: string;
};
