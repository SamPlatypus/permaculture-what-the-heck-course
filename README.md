# Permaculture: What the Heck Is It Anyway?

A free, plain-English beginner course on permaculture: **five modules, three short lessons each, and a five-question multiple-choice quiz per module.** It's written for absolute newcomers, and the tone is irreverent but honest. It doesn't hype anything, it doesn't sell anything, and it says so when a popular claim is shaky.

The content is cut down from **Understory**, a full 72-hour permaculture design course, and its quizzes use the same question format.

- **Read it as a website:** a static site (React + Vite), deployed to GitHub Pages by the included workflow. Progress, quiz scores and notes are saved in the reader's browser only. There are no accounts and no server.
- **Read it as text:** the whole course, answers included, is in [`course/`](./course/README.md) as Markdown.

## The course

| # | Module | Lessons |
|---|--------|---------|
| 1 | **So what the heck is it?** | It's a design system, not a garden style · Three ethics (the bit everything hangs on) · Look before you dig |
| 2 | **Thinking like a designer** | Needs, yields, and the chicken problem · Zones: put things where your feet already go · Sectors, and what to decide first |
| 3 | **Sun, water, and keeping what you're given** | Sunlight is your income · Climate, microclimate, and why copied plans fail · Water: slow it, spread it, sink it |
| 4 | **Soil, compost, and the myth of "away"** | Soil is alive (and it isn't dirt) · Compost, mulch, and chop-and-drop · There is no "away" |
| 5 | **Plants, critters, and change** | Guilds, layers, and diversity that earns its keep · Pests are messages · Start small, watch, adjust |

Every module also has:

- a **"Try this"** activity that needs no land (a balcony or a park bench works), with an optional notes box;
- a **five-question quiz**, where four out of five is a pass and retakes keep the best score.

There's also a **jargon buster** (30 terms) and Holmgren's twelve principles in plain English. All twelve are touched somewhere in the five modules. About 30 minutes of reading in total.

### Where the content came from

Each lesson is rewritten for beginners from these Understory lessons:

| Lesson | Understory source |
|--------|-------------------|
| 1.1 | m01 "What the word is for" |
| 1.2 | m01 "Three ethics, before techniques"; m04 "Limits, including your own" |
| 1.3 | m01 "Reading a place" |
| 2.1 | m03 "Needs, yields, behaviours"; m08 "Relative location" |
| 2.2 | m03 "The garden at the door"; m07 "Zones, sectors, permanence"; m11 "Margins worth keeping" |
| 2.3 | m07 "Zones, sectors, permanence", "Pattern before the catalogue"; m02 "Climate is the regime" |
| 3.1 | m02 "Income, stores, and cascades" |
| 3.2 | m02 "Climate is the regime"; m05 "Appropriate technology and the house"; m10 "Classical landscapes" |
| 3.3 | m02 "Water as a battery"; m11 "Water, drawn carefully" |
| 4.1 | m06 "Soil is not a medium" |
| 4.2 | m06 "Compost, mulch, and chop-and-drop"; m05 "Biological resources" |
| 4.3 | m06 "Close the loop without harming anyone" |
| 5.1 | m08 "Guilds and layered forests"; m10 "Diversity that works" |
| 5.2 | m04 "Signals, not enemies"; m10 "Wildlife and pests"; m11 "The edge effect" |
| 5.3 | m09 "The smallest move that matters", "Succession is a timetable"; m04 records; m12 "What you may claim" |

The module photos come from Understory too.

## Editing the content

All course text lives in [`src/content/`](./src/content):

- `m1.ts` … `m5.ts` hold one module each: lessons, sections, "the gist", "Try this" and the quiz.
- `glossary.ts` holds the jargon buster and the twelve principles.
- `types.ts` defines the shapes.

Quiz questions use Understory's format:

```ts
{
  q: "Zone 1 is best defined as:",
  choices: ["…", "…", "…", "…"], // always four
  a: 0,                          // index of the right answer
  why: "Shown after the learner checks their answers.",
}
```

After editing, run:

```sh
npm run check:content   # 5 modules × 3 lessons, 5 questions × 4 choices, valid answers, images exist
npm run export:md       # regenerate course/ (CI fails if it's out of date)
```

## Running it

Needs Node 22 or newer.

```sh
npm install
npm run dev         # http://localhost:8080
npm run typecheck
npm run build       # static site in dist/, with a page per route and a 404.html
```

## Deploying

`.github/workflows/deploy-pages.yml` checks the content, typechecks, builds and publishes to GitHub Pages on every push to `main`. One-time setup: **Settings → Pages → Source: GitHub Actions.** On a free GitHub plan, Pages needs the repository to be public.

## Accessibility

The site was built with these in mind:

- Atkinson Hyperlegible for body text.
- WCAG AA contrast in both the light theme and the dark theme, which follows the system setting.
- Keyboard and screen-reader friendly: skip link, focus moves to each new page's heading, and the quiz is built from real radio groups.
- Right and wrong answers are marked with text and icons as well as colour.
- 44px touch targets, and the layout is checked down to a 390px-wide phone.
- Reduced-motion support.
