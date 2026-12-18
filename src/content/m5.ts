import type { Module } from "./types.ts";

export const m5: Module = {
  id: "m5",
  n: 5,
  title: "Plants, critters, and change",
  tagline: "Diversity, pests as messages, and starting smaller than you want to.",
  summary:
    "The last module pulls it all together: mixing plants so they help each other, treating pests as information rather than enemies, and starting small enough that you actually finish — then watching, learning and adjusting.",
  principles: [4, 9, 10, 11, 12],
  image: "media/m5.jpg",
  imageAlt: "A mixed planting of beans, leafy greens and orange calendula flowers",
  tryThis: {
    title: "Your first three moves",
    text: "Write a three-step plan for your own place. Step one must be small enough to finish in a weekend and give you a harvest, a repair or a lesson within a season. Step two can be a bit bigger. Step three can be the dream. Then write down one thing you’re deliberately not doing yet, and why waiting is part of the plan. Then go and do step one.",
  },
  lessons: [
    {
      id: "m5-l1",
      title: "Guilds, layers, and diversity that earns its keep",
      blurb: "Mix plants on purpose — and be suspicious of miracle charts.",
      ethics: ["earth", "people"],
      sections: [
        {
          title: "A guild is a set of deals",
          text: "A guild is a group of plants (and sometimes animals) arranged around a central element — often a fruit tree — where each member does something useful: one fixes nitrogen, one makes mulch, one covers the ground, one attracts pollinators or pest-eating insects. The key word is “does”. If you can’t say what job each plant has, you’ve got a collection. Collections are lovely. They just aren’t a design.",
        },
        {
          title: "The layers",
          text: "Forests stack plants in layers: tall canopy trees, smaller trees, shrubs, herbs, groundcovers, root crops and climbing vines, with fungi often counted as an extra layer. A food forest copies that structure using edible and useful plants. Two honest notes. You don’t need every layer, especially in a small space. And a food forest takes years to grow and still needs work. Anyone selling you a maintenance-free food forest is selling something.",
        },
        {
          title: "Diversity that earns its keep",
          text: "Diversity means more than lots of species. It’s several varieties of the same crop, so one disease doesn’t take everything; harvests spread through the year, so one frost isn’t a famine; and plants of different heights and ages. But every addition should earn its place with a yield, a service, or a genuine role for wildlife. A rare plant that does nothing and escapes into local bushland isn’t diversity. It’s a problem with a name tag.",
        },
        {
          title: "Companion planting, honestly",
          text: "You’ll find charts claiming that planting X next to Y repels every pest known to science. Some pairings work for reasons you can see: tall plants shading tender ones, flowers feeding pest-eating wasps, deep and shallow roots sharing the same bed. Many chart claims have little evidence behind them. Prefer pairings with a reason you can observe, try things, and keep notes. Your own garden is a better source than a chart of unknown origin.",
        },
      ],
      gist: "Mix plants on purpose, give every plant a job, and trust what you can observe over what a chart promises.",
    },
    {
      id: "m5-l2",
      title: "Pests are messages",
      blurb: "Before you reach for the spray, read what the problem is telling you.",
      ethics: ["earth", "fair"],
      sections: [
        {
          title: "A pest is a sentence",
          text: "An aphid outbreak is information. Is the plant stressed by too little water, or by soft, sappy growth from too much fertiliser? Is there anywhere nearby for ladybirds and hoverflies to live? Did you plant a big block of one crop — an all-you-can-eat buffet? Mollison had a slogan, “the problem is the solution”. It doesn’t mean you have to love the aphids. It means they’re pointing at something missing from the design.",
        },
        {
          title: "The ladder",
          text: "Integrated pest management is a ladder you climb one rung at a time. First, identify what you’re actually looking at. Then prevent problems by design: healthy soil, the right plant in the right place, mixed plantings. Then invite predators with habitat. Then use barriers, nets and hand-picking. Only then consider a targeted control you understand. Sprays come last, if at all. Jump straight to the spray and you often kill the predators too — and get more pests next time.",
        },
        {
          title: "Habitat is the workforce",
          text: "The creatures that eat your pests need food, water and shelter too. Flowers through the seasons, a shallow dish of water, a patch of long grass, a log pile — these are their wages. Edges, where two habitats meet, like a hedge line or a pond margin, tend to be especially busy with this kind of life. If the only flowers in your garden belong to the crop you harvest, you’ve fired your own pest-control staff.",
        },
        {
          title: "Share a bit",
          text: "A garden that demands zero caterpillars and zero bird damage will end up poisoning its own food web. Plant a little extra and accept that some will go to other creatures — that’s fair share with other species. And learn to identify the common few in your area before declaring war: that weird, spiky larva might be a baby ladybird eating your aphids. Plenty of “pests” are on your side.",
        },
      ],
      gist: "Identify first, prevent by design, invite the predators, and keep sprays as the last resort.",
    },
    {
      id: "m5-l3",
      title: "Start small, watch, adjust",
      blurb: "The best first project is one you’ll actually finish.",
      ethics: ["people", "earth"],
      sections: [
        {
          title: "Least change, greatest effect",
          text: "Mollison’s advice: make the smallest change that gets the biggest result. Move the herb pot next to the kitchen door. Mulch around the tree you already have. Shade the hot west window instead of rebuilding the house. Small, well-placed moves often unlock a whole pattern. Giant first projects — a dam, a hundred trees in a weekend — often reveal that nobody looked properly first.",
        },
        {
          title: "Slow and steady",
          text: "Holmgren’s principle “use small and slow solutions” comes with the proverb “slow and steady wins the race”. Small systems are easier to understand, cheaper to fix, and easier to repeat once they work. A garden you can keep up on a bad week is worth more than a magnificent one that collapses the first time you get sick. Your first season should be finishable. Ambition can come in year three.",
        },
        {
          title: "Nature has a timetable",
          text: "Left alone, bare ground fills with fast “pioneer” plants (often called weeds), then shrubs, then young trees, then — given time and water — forest. This is called succession, and each stage prepares the soil and shelter for the next. Permaculture tries to speed it up, not skip it: pioneers and nitrogen fixers first, then mulch and protection, then the trees that want that shelter. Planting a postcard-perfect food forest straight into bare, compacted ground mostly produces expensive dead seedlings.",
        },
        {
          title: "Keep notes, and keep going",
          text: "Write down what you did and what happened: what thrived, what died, where the frost hit, when the aphids showed up. A notebook is the best permaculture tool nobody sells, and it’s how feedback actually reaches you. One honest note to finish: this course is an introduction, not a qualification. To go deeper, look for a Permaculture Design Course (traditionally 72 hours, ending in a real design), a local permaculture group, or a community garden. Mostly, though: go and look at your place again.",
        },
      ],
      gist: "Start small, let nature’s timetable work for you, write things down, and keep adjusting.",
    },
  ],
  quiz: [
    {
      q: "In permaculture, a “guild” is:",
      choices: [
        "Any group of plants that look nice together",
        "A group of plants and other elements around a centre, where each one does a useful job",
        "A trade union for gardeners",
        "A plant list you copy from a chart",
      ],
      a: 1,
      why: "A guild is a set of working relationships. If you can’t name each member’s job, it’s a collection rather than a design.",
    },
    {
      q: "Your kale is covered in aphids. The best first step is to:",
      choices: [
        "Spray it with whatever’s in the shed",
        "Rip out every kale plant",
        "Look closely: identify the pest, check the plant’s health, and see whether predators have habitat",
        "Ignore it forever",
      ],
      a: 2,
      why: "Identifying and observing are the bottom rungs of the pest-management ladder. Sprays come last, if at all.",
    },
    {
      q: "Which is the most honest view of companion planting charts?",
      choices: [
        "Every claim on them is scientifically proven",
        "They’re all complete nonsense",
        "They’re a reliable replacement for observing your own garden",
        "Some pairings work for reasons you can observe; many claims have little evidence, so test and keep notes",
      ],
      a: 3,
      why: "Prefer pairings with a reason you can see — shade, flowers for predators, different root depths — and treat the rest as experiments.",
    },
    {
      q: "“Succession” describes:",
      choices: [
        "The natural sequence from bare ground to pioneers, shrubs and eventually forest",
        "The order you harvest crops in",
        "Inheriting your parents’ garden",
        "Planting everything at once",
      ],
      a: 0,
      why: "Each stage prepares conditions for the next. Permaculture tries to speed succession up, not skip it.",
    },
    {
      q: "You’re keen to get started. Which first project best fits “use small and slow solutions”?",
      choices: [
        "A dam and a hundred fruit trees, this weekend",
        "A small herb and salad bed by the kitchen door that you can keep up on a busy week",
        "Waiting ten years until you own land",
        "Buying every tool first, then deciding what to do",
      ],
      a: 1,
      why: "Start with something small, close and finishable that gives a harvest or a lesson within a season. Scale up once it works.",
    },
  ],
};
