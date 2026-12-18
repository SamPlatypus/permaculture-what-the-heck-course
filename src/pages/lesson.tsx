import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Lightbulb } from "lucide-react";
import { buttonClass, EthicTags, Kicker, NotFoundBlock, PageTitle } from "@/components/layout";
import { getLesson, lessonMinutes } from "@/content";
import { cn } from "@/lib/cn";
import { useProgress } from "@/lib/progress";
import { useTitle } from "@/lib/use-title";

export function LessonPage() {
  const { moduleId, lessonId } = useParams({ from: "/learn/$moduleId/$lessonId" });
  const found = getLesson(moduleId, lessonId);
  useTitle(found ? found.lesson.title : "Not found");
  const read = useProgress((s) => s.read);
  const markRead = useProgress((s) => s.markRead);
  const markUnread = useProgress((s) => s.markUnread);
  const navigate = useNavigate();

  if (!found) return <NotFoundBlock what="lesson" />;

  const { module, lesson, index } = found;
  const done = !!read[lesson.id];
  const prev = module.lessons[index - 1];
  const next = module.lessons[index + 1];

  const finish = () => {
    markRead(lesson.id);
    if (next) {
      void navigate({ to: "/learn/$moduleId/$lessonId", params: { moduleId: module.id, lessonId: next.id } });
    } else {
      void navigate({ to: "/quiz/$moduleId", params: { moduleId: module.id } });
    }
  };

  return (
    <article className="mx-auto max-w-2xl">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link to="/module/$moduleId" params={{ moduleId: module.id }} className="text-accent underline">
          Module {module.n}: {module.title}
        </Link>
      </nav>

      <ol className="mt-4 flex gap-2" aria-label="Steps in this module">
        {module.lessons.map((l, i) => (
          <li key={l.id} className="flex-1">
            <Link
              to="/learn/$moduleId/$lessonId"
              params={{ moduleId: module.id, lessonId: l.id }}
              aria-current={l.id === lesson.id ? "step" : undefined}
              aria-label={`Lesson ${i + 1}: ${l.title}${read[l.id] ? " (read)" : ""}`}
              className={cn(
                "block h-2 rounded-full",
                l.id === lesson.id ? "bg-accent" : read[l.id] ? "bg-moss" : "bg-line",
              )}
            />
          </li>
        ))}
        <li className="flex-1">
          <Link
            to="/quiz/$moduleId"
            params={{ moduleId: module.id }}
            aria-label="Module quiz"
            className="block h-2 rounded-full bg-line"
          />
        </li>
      </ol>

      <header className="mt-6">
        <Kicker>
          Lesson {index + 1} of {module.lessons.length} · {lessonMinutes(lesson)} min read
        </Kicker>
        <PageTitle className="mt-2">{lesson.title}</PageTitle>
        <p className="mt-3 text-xl leading-relaxed text-muted">{lesson.blurb}</p>
        <div className="mt-4">
          <EthicTags ethics={lesson.ethics} />
        </div>
      </header>

      <div className="mt-10 space-y-10">
        {lesson.sections.map((section, i) => (
          <section key={section.title} aria-labelledby={`${lesson.id}-s${i}`}>
            <h2 id={`${lesson.id}-s${i}`} className="font-display text-2xl font-semibold">
              {section.title}
            </h2>
            <p className="mt-3 text-lg leading-[1.75]">{section.text}</p>
          </section>
        ))}
      </div>

      <aside
        aria-label="The gist"
        className="mt-12 flex gap-4 rounded-xl border border-accent/40 bg-accent-soft p-5"
      >
        <Lightbulb size={24} aria-hidden className="mt-0.5 shrink-0 text-accent" />
        <div>
          <p className="text-sm font-bold tracking-[0.12em] text-accent uppercase">The gist</p>
          <p className="mt-1 text-lg leading-relaxed font-bold text-fg">{lesson.gist}</p>
        </div>
      </aside>

      <div className="no-print mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
        <button type="button" onClick={finish} className={buttonClass()}>
          {done ? <Check size={18} aria-hidden /> : null}
          {next ? (done ? "Next lesson" : "Got it — next lesson") : done ? "On to the quiz" : "Got it — on to the quiz"}
          <ArrowRight size={18} aria-hidden />
        </button>
        {prev ? (
          <Link
            to="/learn/$moduleId/$lessonId"
            params={{ moduleId: module.id, lessonId: prev.id }}
            className={buttonClass("secondary")}
          >
            <ArrowLeft size={18} aria-hidden />
            Previous
          </Link>
        ) : (
          <Link to="/module/$moduleId" params={{ moduleId: module.id }} className={buttonClass("secondary")}>
            <ArrowLeft size={18} aria-hidden />
            Module overview
          </Link>
        )}
        {done ? (
          <button
            type="button"
            onClick={() => markUnread(lesson.id)}
            className="ml-auto min-h-11 text-sm text-muted underline"
          >
            Mark as unread
          </button>
        ) : null}
      </div>
    </article>
  );
}
