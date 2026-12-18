import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, ListChecks, Sprout, Type } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { COURSE_SHORT, ethicCopy, type Ethic } from "@/content";
import { cn } from "@/lib/cn";

const links = [
  {
    to: "/",
    label: "Course",
    icon: BookOpen,
    match: (p: string) => p === "/" || p.startsWith("/module") || p.startsWith("/learn") || p.startsWith("/quiz"),
  },
  { to: "/glossary", label: "Glossary", icon: Type, match: (p: string) => p.startsWith("/glossary") },
  { to: "/progress", label: "Progress", icon: ListChecks, match: (p: string) => p.startsWith("/progress") },
] as const;

export function Layout({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(true);

  // After a client-side navigation, move focus to the new page's heading so
  // screen-reader and keyboard users land at the top of the new content.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const heading = document.getElementById("page-title");
    heading?.focus({ preventScroll: true });
  }, [path]);

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-fg">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <header className="no-print sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2">
          <Link to="/" className="flex min-h-11 items-center gap-2 font-display text-xl leading-none text-fg">
            <Sprout size={22} aria-hidden className="text-moss" />
            <span>{COURSE_SHORT}</span>
            <span className="sr-only">— course home</span>
          </Link>
          <nav aria-label="Main" className="ml-auto hidden items-center gap-1 md:flex">
            {links.map((link) => {
              const on = link.match(path);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={on ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-md px-3 text-[0.95rem] text-muted hover:text-fg",
                    on && "bg-surface text-fg",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 pb-28 pt-6 md:pb-16 md:pt-10">
        {children}
      </main>

      <footer className="no-print border-t border-line pb-24 md:pb-0">
        <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-faint">
          <p>
            A plain-English introduction adapted from <span className="text-muted">Understory</span>, a full
            permaculture design course. Not a qualification, not climate-specific advice. Your progress and notes are
            saved in this browser only.
          </p>
        </div>
      </footer>

      <nav
        aria-label="Main"
        className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 backdrop-blur md:hidden"
      >
        <ul className="grid grid-cols-3">
          {links.map((link) => {
            const Icon = link.icon;
            const on = link.match(path);
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  aria-current={on ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 flex-col items-center justify-center gap-1 text-xs",
                    on ? "font-bold text-accent" : "text-muted",
                  )}
                >
                  <Icon size={20} aria-hidden />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export function PageTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h1
      id="page-title"
      tabIndex={-1}
      className={cn("font-display text-4xl leading-[1.1] font-semibold text-fg outline-none md:text-5xl", className)}
    >
      {children}
    </h1>
  );
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="text-sm font-bold tracking-[0.14em] text-accent uppercase">{children}</p>;
}

export function Bar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      className="block h-1.5 overflow-hidden rounded-full bg-line"
    >
      <span className="block h-full rounded-full bg-moss" style={{ width: `${pct}%` }} />
    </span>
  );
}

export function EthicTags({ ethics }: { ethics: Ethic[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Ethics in this lesson">
      {ethics.map((id) => (
        <li key={id} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
          {ethicCopy[id].label}
        </li>
      ))}
    </ul>
  );
}

/** Shared button styling for links and buttons. */
export function buttonClass(variant: "primary" | "secondary" = "primary", extra?: string) {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2 text-left text-[0.95rem] leading-snug font-bold disabled:cursor-not-allowed disabled:opacity-45",
    variant === "primary"
      ? "bg-accent text-accent-ink hover:brightness-110"
      : "border border-line text-fg hover:bg-surface",
    extra,
  );
}

export function NotFoundBlock({ what }: { what: string }) {
  return (
    <div className="max-w-xl">
      <PageTitle>Nothing growing here.</PageTitle>
      <p className="mt-4 text-lg text-muted">
        That {what} doesn’t exist — maybe a typo, maybe it was composted. Either way, the course is this way.
      </p>
      <Link to="/" className={buttonClass("primary", "mt-6")}>
        Back to the course
      </Link>
    </div>
  );
}
