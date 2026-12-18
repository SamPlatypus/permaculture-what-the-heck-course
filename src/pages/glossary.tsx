import { Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Kicker, PageTitle } from "@/components/layout";
import { getModule, glossary, modules, principles } from "@/content";
import { useTitle } from "@/lib/use-title";

function slug(term: string) {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function GlossaryPage() {
  useTitle("Jargon buster");
  const [query, setQuery] = useState("");

  const terms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...glossary]
      .sort((a, b) => a.term.localeCompare(b.term))
      .filter((g) => !q || g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="mx-auto max-w-3xl">
      <Kicker>Glossary</Kicker>
      <PageTitle className="mt-2">Jargon buster</PageTitle>
      <p className="mt-3 text-lg text-muted">
        Permaculture has a lot of words that sound more complicated than they are. Here they are in plain English.
      </p>

      <div className="mt-6">
        <label htmlFor="glossary-search" className="font-bold">
          Find a word
        </label>
        <div className="relative mt-2">
          <Search size={18} aria-hidden className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-faint" />
          <input
            id="glossary-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. swale, guild, zone"
            className="min-h-11 w-full rounded-lg border border-line bg-elev py-2 pr-3 pl-10 text-base text-fg placeholder:text-faint focus:border-accent"
          />
        </div>
        <p className="mt-2 text-sm text-muted" aria-live="polite">
          {query ? `${terms.length} match${terms.length === 1 ? "" : "es"}` : `${glossary.length} terms`}
        </p>
      </div>

      <dl className="mt-6 divide-y divide-line border-y border-line">
        {terms.map((entry) => {
          const module = entry.module ? getModule(entry.module) : undefined;
          return (
            <div key={entry.term} id={slug(entry.term)} className="scroll-mt-20 py-4">
              <dt className="font-display text-xl font-semibold">{entry.term}</dt>
              <dd className="mt-1 leading-relaxed text-muted">
                {entry.definition}
                {module ? (
                  <>
                    {" "}
                    <Link
                      to="/module/$moduleId"
                      params={{ moduleId: module.id }}
                      className="whitespace-nowrap text-accent underline"
                    >
                      Module {module.n}
                    </Link>
                  </>
                ) : null}
              </dd>
            </div>
          );
        })}
      </dl>
      {terms.length === 0 ? (
        <p className="mt-4 text-muted">
          Nothing matches “{query}”. It may be one for the full course — or just a very good word you made up.
        </p>
      ) : null}

      <section id="principles" aria-labelledby="principles-title" className="mt-14 scroll-mt-20">
        <h2 id="principles-title" className="font-display text-3xl font-semibold">
          Holmgren’s twelve principles, translated
        </h2>
        <p className="mt-3 text-muted">
          David Holmgren boiled permaculture design down to twelve principles in 2002. You’ll see them quoted
          everywhere. Here’s what each one means, and where this course touches it.
        </p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {principles.map((p) => {
            const where = modules.filter((m) => m.principles.includes(p.n));
            return (
              <li key={p.n} className="rounded-xl border border-line bg-elev p-4">
                <p className="font-bold">
                  <span className="text-accent tabular-nums">{p.n}.</span> {p.name}
                </p>
                <p className="mt-1 text-muted">{p.plain}</p>
                <p className="mt-2 text-sm">
                  {where.map((m, i) => (
                    <span key={m.id}>
                      {i > 0 ? ", " : ""}
                      <Link to="/module/$moduleId" params={{ moduleId: m.id }} className="text-accent underline">
                        Module {m.n}
                      </Link>
                    </span>
                  ))}
                </p>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
