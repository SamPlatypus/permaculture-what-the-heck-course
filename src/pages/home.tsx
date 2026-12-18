import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ClipboardList, ListChecks, Shovel } from "lucide-react";
import { Bar, buttonClass, Kicker, PageTitle } from "@/components/layout";
import { courseMinutes, ethicCopy, modules } from "@/content";
import { asset } from "@/lib/asset";
import { courseStatus, nextStep, useProgress } from "@/lib/progress";
import { useTitle } from "@/lib/use-title";

const lessonCount = modules.reduce((n, m) => n + m.lessons.length, 0);
const avgMinutes = Math.max(1, Math.round(courseMinutes() / lessonCount));

const how = [
  {
    icon: ClipboardList,
    title: "Short lessons",
    text: `Three per module, about ${avgMinutes} minute${avgMinutes === 1 ? "" : "s"} of reading each. They build on each other, but nobody’s checking.`,
  },
  {
    icon: ListChecks,
    title: "A quick quiz",
    text: "Five multiple-choice questions per module. Get four right to pass. Retake as often as you like; your best score sticks.",
  },
  {
    icon: Shovel,
    title: "Something to try",
    text: "Each module ends with a small real-world activity. No land required — a balcony or a park bench works fine.",
  },
];

export function HomePage() {
  useTitle();
  const read = useProgress((s) => s.read);
  const quizzes = useProgress((s) => s.quizzes);
  const data = { read, quizzes };
  const status = courseStatus(data);
  const next = nextStep(data);
  const started = Object.keys(read).length > 0 || Object.keys(quizzes).length > 0;

  return (
    <>
      <section className="grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <Kicker>A free beginner course · about {courseMinutes()} minutes of reading</Kicker>
          <PageTitle className="mt-3 md:text-6xl">Permaculture: what the heck is it anyway?</PageTitle>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            You’ve heard the word. Maybe someone mentioned swales at a party, or you saw a spiral herb garden and felt
            vaguely judged. This is the plain-English version: what permaculture actually is, how the thinking works,
            and where to start — no land, jargon or prior knowledge required.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {next.kind === "lesson" ? (
              <Link
                to="/learn/$moduleId/$lessonId"
                params={{ moduleId: next.module.id, lessonId: next.lessonId }}
                className={buttonClass()}
              >
                {started ? `Continue: ${next.title}` : "Start the first lesson"}
                <ArrowRight size={18} aria-hidden />
              </Link>
            ) : next.kind === "quiz" ? (
              <Link to="/quiz/$moduleId" params={{ moduleId: next.module.id }} className={buttonClass()}>
                Continue: {next.title}
                <ArrowRight size={18} aria-hidden />
              </Link>
            ) : (
              <Link to="/progress" className={buttonClass()}>
                You finished — see what’s next
                <ArrowRight size={18} aria-hidden />
              </Link>
            )}
            <Link to="/glossary" className={buttonClass("secondary")}>
              Jargon buster
            </Link>
          </div>
        </div>
        <figure className="md:col-span-5">
          <img
            src={asset("media/hero.jpg")}
            alt="Mist over a water-filled ditch running between young trees at dawn"
            width={1200}
            height={675}
            className="aspect-video w-full rounded-xl object-cover"
          />
          <figcaption className="mt-2 text-sm text-faint">
            A swale holding water at first light. Don’t dig one yet — Module 3 explains why.
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="how" className="mt-14">
        <h2 id="how" className="font-display text-2xl font-semibold">
          How this works
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {how.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-xl border border-line bg-elev p-5">
              <Icon size={22} aria-hidden className="text-moss" />
              <h3 className="mt-3 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="modules" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="modules" className="font-display text-3xl font-semibold">
            The five modules
          </h2>
          <p className="text-sm text-muted tabular-nums">
            {status.complete} of {status.total} complete
          </p>
        </div>
        <div className="mt-3">
          <Bar value={status.ratio} label="Course progress" />
        </div>
        <ol className="mt-6 grid gap-4">
          {modules.map((module, i) => {
            const s = status.statuses[i];
            return (
              <li key={module.id}>
                <Link
                  to="/module/$moduleId"
                  params={{ moduleId: module.id }}
                  className="group grid grid-cols-[5.5rem_1fr] gap-4 rounded-xl border border-line bg-elev p-3 hover:border-accent sm:grid-cols-[9rem_1fr] sm:p-4"
                >
                  <img
                    src={asset(module.image)}
                    alt=""
                    width={400}
                    height={267}
                    loading="lazy"
                    className="aspect-square w-full rounded-lg object-cover sm:aspect-[3/2]"
                  />
                  <span className="flex min-w-0 flex-col justify-center">
                    <span className="text-sm font-bold text-accent">Module {module.n}</span>
                    <span className="font-display text-xl leading-snug font-semibold text-fg group-hover:underline sm:text-2xl">
                      {module.title}
                    </span>
                    <span className="mt-1 hidden text-muted sm:block">{module.tagline}</span>
                    <span className="mt-2 flex items-center gap-2 text-sm text-muted">
                      {s.complete ? (
                        <>
                          <Check size={16} aria-hidden className="text-moss" />
                          <span className="text-moss">Done</span>
                        </>
                      ) : (
                        <span className="tabular-nums">
                          {s.lessonsRead}/{s.lessonsTotal} lessons ·{" "}
                          {s.passed ? "quiz passed" : s.quiz ? "quiz not passed yet" : "quiz to go"}
                        </span>
                      )}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="ethics" className="mt-14">
        <h2 id="ethics" className="font-display text-2xl font-semibold">
          The whole thing in three lines
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Everything in permaculture is meant to pass these three ethics. Module 1 explains them properly.
        </p>
        <ul className="mt-4 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {(["earth", "people", "fair"] as const).map((id) => (
            <li key={id} className="bg-elev p-5">
              <h3 className="font-display text-xl font-semibold">{ethicCopy[id].label}</h3>
              <p className="mt-1 text-muted">{ethicCopy[id].line}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="honest" className="mt-14 rounded-xl border border-line bg-surface p-5 md:p-6">
        <h2 id="honest" className="font-display text-2xl font-semibold">
          What this is (and isn’t)
        </h2>
        <div className="mt-3 grid gap-4 text-muted md:grid-cols-2">
          <p>
            It’s a short, honest introduction, cut down from <strong className="text-fg">Understory</strong>, a full
            permaculture design course. It aims to give you the ideas and the vocabulary, plus a few things to try
            this week.
          </p>
          <p>
            It isn’t a qualification, it isn’t advice tuned to your climate, and it isn’t selling anything. There are no
            accounts: your progress and notes stay in this browser and nowhere else.
          </p>
        </div>
      </section>
    </>
  );
}
