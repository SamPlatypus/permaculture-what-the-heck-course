import { create } from "zustand";
import { persist } from "zustand/middleware";
import { modules, PASS_RATIO, type Module } from "@/content";

export type QuizRecord = {
  best: number;
  last: number;
  attempts: number;
  answers: number[];
};

type ProgressData = {
  /** Lesson id → time it was marked read. */
  read: Record<string, number>;
  quizzes: Record<string, QuizRecord>;
  notes: Record<string, string>;
};

type Progress = ProgressData & {
  markRead: (lessonId: string) => void;
  markUnread: (lessonId: string) => void;
  saveQuiz: (moduleId: string, answers: number[], score: number) => void;
  setNote: (moduleId: string, text: string) => void;
  reset: () => void;
};

const empty: ProgressData = { read: {}, quizzes: {}, notes: {} };

/** Everything stays in this browser's localStorage. No accounts, no server. */
export const useProgress = create<Progress>()(
  persist(
    (set) => ({
      ...empty,
      markRead: (lessonId) =>
        set((s) => (s.read[lessonId] ? s : { read: { ...s.read, [lessonId]: Date.now() } })),
      markUnread: (lessonId) =>
        set((s) => {
          const read = { ...s.read };
          delete read[lessonId];
          return { read };
        }),
      saveQuiz: (moduleId, answers, score) =>
        set((s) => {
          const prior = s.quizzes[moduleId];
          return {
            quizzes: {
              ...s.quizzes,
              [moduleId]: {
                best: Math.max(prior?.best ?? 0, score),
                last: score,
                attempts: (prior?.attempts ?? 0) + 1,
                answers,
              },
            },
          };
        }),
      setNote: (moduleId, text) => set((s) => ({ notes: { ...s.notes, [moduleId]: text } })),
      reset: () => set({ ...empty }),
    }),
    { name: "wth-permaculture-progress", version: 1 },
  ),
);

export type ModuleStatus = {
  lessonsRead: number;
  lessonsTotal: number;
  quiz?: QuizRecord;
  passed: boolean;
  complete: boolean;
  /** 0–1: three lessons and the quiz count equally. */
  ratio: number;
};

export function moduleStatus(data: Pick<ProgressData, "read" | "quizzes">, module: Module): ModuleStatus {
  const lessonsRead = module.lessons.filter((l) => data.read[l.id]).length;
  const quiz = data.quizzes[module.id];
  const passed = !!quiz && quiz.best >= PASS_RATIO;
  const steps = module.lessons.length + 1;
  return {
    lessonsRead,
    lessonsTotal: module.lessons.length,
    quiz,
    passed,
    complete: passed && lessonsRead === module.lessons.length,
    ratio: (lessonsRead + (passed ? 1 : 0)) / steps,
  };
}

export type NextStep =
  | { kind: "lesson"; module: Module; lessonId: string; title: string }
  | { kind: "quiz"; module: Module; title: string }
  | { kind: "done" };

/** The first lesson not yet read, or the first quiz not yet passed, in course order. */
export function nextStep(data: Pick<ProgressData, "read" | "quizzes">): NextStep {
  for (const module of modules) {
    const lesson = module.lessons.find((l) => !data.read[l.id]);
    if (lesson) return { kind: "lesson", module, lessonId: lesson.id, title: lesson.title };
    if (!moduleStatus(data, module).passed) return { kind: "quiz", module, title: `Module ${module.n} quiz` };
  }
  return { kind: "done" };
}

export function courseStatus(data: Pick<ProgressData, "read" | "quizzes">) {
  const statuses = modules.map((m) => moduleStatus(data, m));
  const complete = statuses.filter((s) => s.complete).length;
  const ratio = statuses.reduce((sum, s) => sum + s.ratio, 0) / statuses.length;
  return { statuses, complete, total: modules.length, ratio, finished: complete === modules.length };
}
