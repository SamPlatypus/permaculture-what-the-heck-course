import { Link, useParams } from "@tanstack/react-router";
import { ArrowRight, Check, Circle } from "lucide-react";
import { buttonClass, Kicker, NotFoundBlock, PageTitle } from "@/components/layout";
import { getModule, lessonMinutes, modules, nextModule, principles } from "@/content";
import { asset } from "@/lib/asset";
import { moduleStatus, useProgress } from "@/lib/progress";
import { useTitle } from "@/lib/use-title";

export function ModulePage() {
  const { moduleId } = useParams({ from: "/module/$moduleId" });
  const module = getModule(moduleId);
  useTitle(module ? `Module ${module.n}: ${module.title}` : "Not found");
  const read = useProgress((s) => s.read);
  const quizzes = useProgress((s) => s.quizzes);
  const note = useProgress((s) => s.notes[moduleId] ?? "");
  const setNote = useProgress((s) => s.setNote);

  if (!module) return <NotFoundBlock what="module" />;

  const status = moduleStatus({ read, quizzes }, module);
  const firstUnread = module.lessons.find((l) => !read[l.id]) ?? module.lessons[0];
  const next = nextModule(module);
  const covered = principles.filter((p) => module.principles.includes(p.n));

  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link to="/" className="text-accent underline">
          Course
        </Link>
        <span className="mx-2 text-faint" aria-hidden>
          /
        </span>
        <span className="text-muted">
          Module {module.n} of {modules.length}
        </span>
      </nav>

      <div className="mt-4 grid gap-8 md:grid-cols-[1.25fr_1fr] md:items-center">
        <div>
          <Kicker>Module {module.n}</Kicker>
          <PageTitle className="mt-2">{module.title}</PageTitle>
          <p className="mt-3 font-display text-xl text-muted italic">{module.tagline}</p>
          <p className="mt-5 text-lg leading-relaxed">{module.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {status.lessonsRead < status.lessonsTotal ? (
              <Link
                to="/learn/$moduleId/$lessonId"
                params={{ moduleId: module.id, lessonId: firstUnread.id }}
                className={buttonClass()}
              >
                {status.lessonsRead ? "Next lesson" : "Start lesson 1"}
                <ArrowRight size={18} aria-hidden />
              </Link>
            ) : (
              <Link to="/quiz/$moduleId" params={{ moduleId: module.id }} className={buttonClass()}>
                {status.passed ? "Retake the quiz" : "Take the quiz"}
                <ArrowRight size={18} aria-hidden />
              </Link>
            )}
          </div>
        </div>
        <img
          src={asset(module.image)}
          alt={module.imageAlt}
          width={1200}
          height={800}
          className="aspect-[3/2] w-full rounded-xl object-cover"
        />
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <section aria-labelledby="lessons">
          <h2 id="lessons" className="font-display text-2xl font-semibold">
            Lessons
          </h2>
          <ol className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line bg-elev">
            {module.lessons.map((lesson, i) => {
              const done = !!read[lesson.id];
              return (
                <li key={lesson.id}>
                  <Link
                    to="/learn/$moduleId/$lessonId"
                    params={{ moduleId: module.id, lessonId: lesson.id }}
                    className="group flex gap-4 p-4 hover:bg-surface"
                  >
                    <span className="mt-1 shrink-0" aria-hidden>
                      {done ? (
                        <Check size={20} className="text-moss" />
                      ) : (
                        <Circle size={20} className="text-faint" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="text-lg font-bold text-fg group-hover:underline">
                          {i + 1}. {lesson.title}
                        </span>
                        <span className="text-sm text-faint tabular-nums">{lessonMinutes(lesson)} min</span>
                      </span>
                      <span className="mt-1 block text-muted">{lesson.blurb}</span>
                      <span className="sr-only">{done ? "(read)" : "(not read yet)"}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>

          <Link
            to="/quiz/$moduleId"
            params={{ moduleId: module.id }}
            className="group mt-4 flex items-center justify-between gap-4 rounded-xl border border-line bg-elev p-4 hover:bg-surface"
          >
            <span>
              <span className="block text-lg font-bold text-fg group-hover:underline">Quiz · five questions</span>
              <span className="text-muted">Four right to pass. Retakes keep your best score.</span>
            </span>
            <span
              className={
                status.passed
                  ? "shrink-0 rounded-full bg-moss-soft px-3 py-1 text-sm font-bold text-moss"
                  : "shrink-0 rounded-full bg-surface px-3 py-1 text-sm text-muted"
              }
            >
              {status.quiz ? `Best ${Math.round(status.quiz.best * 5)}/5` : "Not taken"}
            </span>
          </Link>
        </section>

        <aside aria-labelledby="principles" className="md:pt-12">
          <div className="rounded-xl border border-line p-5">
            <h2 id="principles" className="text-sm font-bold tracking-[0.12em] text-accent uppercase">
              Holmgren principles in here
            </h2>
            <p className="mt-2 text-sm text-muted">
              Permaculture’s official-sounding names for the ideas in this module.{" "}
              <Link to="/glossary" hash="principles" className="text-accent underline">
                All twelve
              </Link>
              .
            </p>
            <ul className="mt-4 space-y-3">
              {covered.map((p) => (
                <li key={p.n}>
                  <p className="font-bold">
                    {p.n}. {p.name}
                  </p>
                  <p className="text-muted">{p.plain}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section aria-labelledby="try" className="mt-12 rounded-xl border border-line bg-surface p-5 md:p-6">
        <Kicker>Try this</Kicker>
        <h2 id="try" className="mt-1 font-display text-2xl font-semibold">
          {module.tryThis.title}
        </h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed">{module.tryThis.text}</p>
        <label htmlFor={`note-${module.id}`} className="mt-6 block font-bold">
          Your notes <span className="font-normal text-muted">(optional — saved in this browser only)</span>
        </label>
        <textarea
          id={`note-${module.id}`}
          value={note}
          onChange={(event) => setNote(module.id, event.target.value)}
          rows={6}
          className="mt-2 w-full rounded-lg border border-line bg-elev p-4 text-base leading-relaxed text-fg placeholder:text-faint focus:border-accent"
          placeholder="What did you notice?"
        />
      </section>

      {next ? (
        <p className="mt-10">
          <Link to="/module/$moduleId" params={{ moduleId: next.id }} className="text-accent underline">
            Up next: Module {next.n} — {next.title}
          </Link>
        </p>
      ) : null}
    </>
  );
}
