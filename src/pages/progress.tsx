import { Link } from "@tanstack/react-router";
import { Check, Circle } from "lucide-react";
import { Bar, buttonClass, Kicker, PageTitle } from "@/components/layout";
import { modules } from "@/content";
import { asset } from "@/lib/asset";
import { courseStatus, useProgress } from "@/lib/progress";
import { useTitle } from "@/lib/use-title";

const nextSteps = [
  {
    title: "Do step one",
    text: "Go back to the plan you wrote in Module 5 and do the small first thing. This week, ideally.",
  },
  {
    title: "Find your people",
    text: "Look for a local permaculture group, a community garden or a seed swap. Learning next to people with dirt under their nails beats any website, this one included.",
  },
  {
    title: "Read a proper book",
    text: "Two common starting points: Toby Hemenway’s Gaia’s Garden (home-scale, written for North America) and David Holmgren’s Permaculture: Principles and Pathways Beyond Sustainability (the twelve principles in depth).",
  },
  {
    title: "Take the long version",
    text: "Understory, the course this one was cut down from, follows the whole 72-hour design-course syllabus: climate, trees, animals, buildings, earthworks and the rest.",
  },
  {
    title: "If you want a qualification",
    text: "Look for a Permaculture Design Course taught in person by an experienced teacher, ideally in your own climate. It traditionally ends with a real design you present and defend.",
  },
];

export function ProgressPage() {
  useTitle("Your progress");
  const read = useProgress((s) => s.read);
  const quizzes = useProgress((s) => s.quizzes);
  const reset = useProgress((s) => s.reset);
  const status = courseStatus({ read, quizzes });

  return (
    <div className="mx-auto max-w-3xl">
      <Kicker>Progress</Kicker>
      <PageTitle className="mt-2">{status.finished ? "You finished. Nice." : "How you’re going"}</PageTitle>
      <p className="mt-3 text-lg text-muted">
        A module counts as done when you’ve read its three lessons and passed its quiz. Progress is saved in this
        browser only.
      </p>
      <div className="mt-6">
        <p className="mb-2 font-bold tabular-nums">
          {status.complete} of {status.total} modules done
        </p>
        <Bar value={status.ratio} label="Course progress" />
      </div>

      <ol className="mt-8 divide-y divide-line overflow-hidden rounded-xl border border-line bg-elev">
        {modules.map((module, i) => {
          const s = status.statuses[i];
          return (
            <li key={module.id}>
              <Link
                to="/module/$moduleId"
                params={{ moduleId: module.id }}
                className="group flex items-start gap-4 p-4 hover:bg-surface"
              >
                <span className="mt-1 shrink-0" aria-hidden>
                  {s.complete ? <Check size={20} className="text-moss" /> : <Circle size={20} className="text-faint" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold group-hover:underline">
                    {module.n}. {module.title}
                  </span>
                  <span className="mt-1 block text-muted tabular-nums">
                    {s.lessonsRead}/{s.lessonsTotal} lessons read · quiz{" "}
                    {s.quiz ? `best ${Math.round(s.quiz.best * module.quiz.length)}/${module.quiz.length}` : "not taken"}
                    {s.complete ? " · done" : ""}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      {status.finished ? (
        <section aria-labelledby="done" className="mt-12">
          <img
            src={asset("media/finish.jpg")}
            alt="A young tree in a ring of mulch with a watering can beside it"
            width={1200}
            height={800}
            className="aspect-[2/1] w-full rounded-xl object-cover"
          />
          <h2 id="done" className="mt-6 font-display text-3xl font-semibold">
            What that means (and doesn’t)
          </h2>
          <p className="mt-3 text-lg leading-relaxed">
            You now know what permaculture is, how its designers think, and enough vocabulary to follow a
            conversation about swales without nodding nervously. That’s a real start.
          </p>
          <p className="mt-3 text-lg leading-relaxed">
            It isn’t a qualification, and there’s no certificate here on purpose — a short online course shouldn’t
            pretend to be something it isn’t. The real test is your own place, over a few seasons.
          </p>
        </section>
      ) : null}

      <section aria-labelledby="next" className="mt-12">
        <h2 id="next" className="font-display text-2xl font-semibold">
          {status.finished ? "Where to go from here" : "When you’re done, where next?"}
        </h2>
        <ol className="mt-4 space-y-4">
          {nextSteps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="font-display text-2xl font-semibold text-accent tabular-nums">{i + 1}</span>
              <span>
                <span className="block font-bold">{step.title}</span>
                <span className="text-muted">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="reset" className="no-print mt-14 border-t border-line pt-6">
        <h2 id="reset" className="font-bold">
          Start over
        </h2>
        <p className="mt-1 text-muted">Clears lessons read, quiz scores and your notes from this browser.</p>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Clear all your progress and notes? This can’t be undone.")) reset();
          }}
          className={buttonClass("secondary", "mt-3")}
        >
          Reset my progress
        </button>
      </section>
    </div>
  );
}
