import { Link, useParams } from "@tanstack/react-router";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClass, Kicker, NotFoundBlock, PageTitle } from "@/components/layout";
import { getModule, nextModule, PASS_RATIO, type Module } from "@/content";
import { cn } from "@/lib/cn";
import { useProgress } from "@/lib/progress";
import { useTitle } from "@/lib/use-title";

const LETTERS = "ABCD";

export function QuizPage() {
  const { moduleId } = useParams({ from: "/quiz/$moduleId" });
  const module = getModule(moduleId);
  useTitle(module ? `Module ${module.n} quiz` : "Not found");
  if (!module) return <NotFoundBlock what="quiz" />;
  // Remount per module so answers never leak between quizzes.
  return <Quiz key={module.id} module={module} />;
}

function verdict(correct: number, total: number) {
  if (correct === total) return "Full marks. Smugness is permitted, briefly.";
  if (correct / total >= PASS_RATIO) return "That’s a pass. The note under the one you missed says why.";
  return "Not yet — no shame in that. The notes under each question explain the answers. Have another go when you’re ready.";
}

function Quiz({ module }: { module: Module }) {
  const saveQuiz = useProgress((s) => s.saveQuiz);
  const prior = useProgress((s) => s.quizzes[module.id]);
  const [answers, setAnswers] = useState<number[]>(() => module.quiz.map(() => -1));
  const [submitted, setSubmitted] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const total = module.quiz.length;
  const answered = answers.filter((a) => a >= 0).length;
  const correct = module.quiz.reduce((sum, q, i) => sum + (answers[i] === q.a ? 1 : 0), 0);
  const score = correct / total;
  const passed = score >= PASS_RATIO;
  const next = nextModule(module);

  useEffect(() => {
    if (submitted) resultRef.current?.focus();
  }, [submitted]);

  const choose = (qi: number, ci: number) => {
    setSubmitted(false);
    setAnswers((current) => current.map((value, i) => (i === qi ? ci : value)));
  };

  const retry = () => {
    setSubmitted(false);
    setAnswers(module.quiz.map(() => -1));
    window.scrollTo({ top: 0 });
    document.getElementById("page-title")?.focus({ preventScroll: true });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link to="/module/$moduleId" params={{ moduleId: module.id }} className="text-accent underline">
          Module {module.n}: {module.title}
        </Link>
      </nav>
      <div className="mt-6">
        <Kicker>Module {module.n} quiz</Kicker>
        <PageTitle className="mt-2">Five questions. No tricks.</PageTitle>
        <p className="mt-3 text-lg text-muted">
          Get {Math.ceil(PASS_RATIO * total)} out of {total} to pass. Retake as often as you like.
          {prior
            ? ` Your best so far: ${Math.round(prior.best * total)}/${total} from ${prior.attempts} attempt${prior.attempts === 1 ? "" : "s"}.`
            : ""}
        </p>
      </div>

      <form
        className="mt-8"
        onSubmit={(event) => {
          event.preventDefault();
          if (answered < total) return;
          setSubmitted(true);
          saveQuiz(module.id, answers, score);
        }}
      >
        <ol className="space-y-8">
          {module.quiz.map((question, qi) => {
            const picked = answers[qi];
            const right = picked === question.a;
            return (
              <li key={question.q} className="rounded-xl border border-line bg-elev p-4 sm:p-5">
                <fieldset>
                  <legend className="text-lg leading-snug font-bold text-fg">
                    <span className="text-accent">{qi + 1}.</span> {question.q}
                  </legend>
                  <div className="mt-4 space-y-2">
                    {question.choices.map((choice, ci) => {
                      const selected = picked === ci;
                      const isAnswer = ci === question.a;
                      return (
                        <label
                          key={choice}
                          className={cn(
                            "flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border px-3 py-3",
                            selected ? "border-accent bg-accent-soft" : "border-line hover:bg-surface",
                            submitted && isAnswer && "border-moss bg-moss-soft",
                            submitted && selected && !isAnswer && "border-rust bg-rust-soft",
                          )}
                        >
                          <input
                            type="radio"
                            name={`q-${qi}`}
                            value={ci}
                            checked={selected}
                            onChange={() => choose(qi, ci)}
                            className="mt-1 size-4 shrink-0 accent-[var(--color-accent)]"
                          />
                          <span className="flex-1">
                            <span className="sr-only">{LETTERS[ci]}. </span>
                            {choice}
                            {submitted && isAnswer ? (
                              <span className="mt-1 flex items-center gap-1 text-sm font-bold text-moss">
                                <Check size={16} aria-hidden /> Right answer
                              </span>
                            ) : null}
                            {submitted && selected && !isAnswer ? (
                              <span className="mt-1 flex items-center gap-1 text-sm font-bold text-rust">
                                <X size={16} aria-hidden /> Your pick
                              </span>
                            ) : null}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {submitted ? (
                    <p className="mt-4 leading-relaxed">
                      <strong className={right ? "text-moss" : "text-rust"}>{right ? "Correct." : "Not quite."}</strong>{" "}
                      <span className="text-muted">{question.why}</span>
                    </p>
                  ) : null}
                </fieldset>
              </li>
            );
          })}
        </ol>

        <div className="no-print mt-8 flex flex-wrap items-center gap-4">
          <button type="submit" disabled={answered < total} className={buttonClass()}>
            Check my answers
          </button>
          {!submitted ? (
            <p className="text-muted tabular-nums" aria-live="polite">
              {answered} of {total} answered
            </p>
          ) : null}
        </div>
      </form>

      {submitted ? (
        <div
          ref={resultRef}
          tabIndex={-1}
          role="status"
          className={cn(
            "mt-8 rounded-xl border p-5 outline-none",
            passed ? "border-moss bg-moss-soft" : "border-line bg-surface",
          )}
        >
          <p className="font-display text-3xl font-semibold tabular-nums">
            {correct}/{total}
          </p>
          <p className="mt-1 text-lg">{verdict(correct, total)}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {passed && next ? (
              <Link to="/module/$moduleId" params={{ moduleId: next.id }} className={buttonClass()}>
                Module {next.n}: {next.title}
                <ArrowRight size={18} aria-hidden />
              </Link>
            ) : null}
            {passed && !next ? (
              <Link to="/progress" className={buttonClass()}>
                See your progress
                <ArrowRight size={18} aria-hidden />
              </Link>
            ) : null}
            <button type="button" onClick={retry} className={buttonClass(passed ? "secondary" : "primary")}>
              <RotateCcw size={18} aria-hidden />
              Try again
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
