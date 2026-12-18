import type { Module } from "./types.ts";

export const m3: Module = {
  id: "m3",
  n: 3,
  title: "Sun, water, and keeping what you’re given",
  tagline: "Your place gets free energy every day. Most of it walks straight out the gate.",
  summary:
    "Every place receives sunlight, rain and seasonal surpluses for free. This module is about catching some of that, storing it in useful forms, and using it more than once — without hogging what other people need.",
  principles: [2, 5],
  image: "media/m3.jpg",
  imageAlt: "A corrugated-iron rain tank beside a still pond reflecting the sky",
  tryThis: {
    title: "Follow the rain",
    text: "Next time it rains properly, go outside (umbrella optional). Where does water run? Where does it pool? Where does it vanish fast? Which bits of ground stay dry? Mark it on your map. Then list three free things your place receives that currently go to waste — runoff, autumn leaves, a summer glut, heat on a sunny wall — and one simple way to store each of them.",
  },
  lessons: [
    {
      id: "m3-l1",
      title: "Sunlight is your income",
      blurb: "Free energy arrives every day. The trick is having somewhere to put it.",
      ethics: ["earth", "fair"],
      sections: [
        {
          title: "Income and savings",
          text: "Think of sunlight as your place’s income: it turns up every day, and plants convert it into food, wood and leaves. Rain is income too. Fossil fuels are more like a huge inheritance — millions of years of stored sunlight that we’re spending very fast. Permaculture leans on the income and treats the inheritance carefully. Not out of purity, but because income keeps arriving and inheritances run out.",
        },
        {
          title: "Stores you can actually keep",
          text: "Energy is only useful if you can store some of it for later. Classic stores: water in a tank or in the soil, carbon in trees and mulch, heat in a brick wall or a stone floor, food in a pantry, seed saved in a labelled jar — and, often overlooked, skills in a person. Knowing how to make jam is a store. A shed full of gadgets nobody knows how to fix is not much of one.",
        },
        {
          title: "Use it more than once",
          text: "Mollison’s rule: use a resource at its highest value first, then let it cascade down to the next use. Roof water can be drinking water; the overflow can water the garden; the garden runoff can top up a pond. Heat from cooking can warm the kitchen on a winter night. Each step has to be real, legal and safe — drinking water and pond water are different jobs — but most places waste a resource after one use simply because nobody thought about step two.",
        },
        {
          title: "Make hay while the sun shines",
          text: "Seasons hand out surpluses: a summer glut of tomatoes, a pile of autumn leaves, a week of heavy rain. If you don’t catch them, they leave. Dry, freeze, ferment or bottle the glut. Stockpile the leaves for mulch. Store the rain. The “hungry gap” in late winter and early spring isn’t bad luck — it’s what happens when nothing was stored. The old proverb was always a design brief.",
        },
      ],
      gist: "Catch the free stuff when it arrives, store it in a form you can use, and use it more than once.",
    },
    {
      id: "m3-l2",
      title: "Climate, microclimate, and why copied plans fail",
      blurb: "You can’t change your climate. You can absolutely change a corner of it.",
      ethics: ["earth"],
      sections: [
        {
          title: "Name your climate",
          text: "Before you choose a single plant, work out your climate: how much rain falls, and when; how hot and how cold it gets; whether you get frost; where the strong winds come from; whether fire or drought are regular visitors. Your local weather service has the numbers. This sounds dull, but it’s the difference between a plan and a hope. A tropical food forest copied into a cold climate is a very expensive compost heap.",
        },
        {
          title: "Microclimates are designable",
          text: "Inside your climate there are lots of tiny climates. A sunny brick wall stores heat and can ripen fruit that would sulk elsewhere. The bottom of a slope collects cold air and frost. A pond reflects light and softens temperature swings. A hedge can turn a windy corner into a sheltered one. These differences are often only a few degrees — but a few degrees can be the difference between a plant fruiting and a plant dying.",
        },
        {
          title: "Sun, shade and the seasons",
          text: "The sun rides higher in summer and lower in winter, so shade moves through the year. A deciduous tree on the sunny side of a house gives shade in summer, then drops its leaves to let the winter sun in — free cooling and heating from one plant. An evergreen in the same spot blocks the winter sun you wanted. Before you plant anything tall, picture its shadow at midday in midwinter.",
        },
        {
          title: "Why copied plans fail",
          text: "Permaculture books and videos are full of gorgeous systems that work brilliantly — where they are. Swales in a dry climate, banana circles in the tropics, polytunnels somewhere cold. The patterns can travel; the exact recipes often can’t. When you see a great idea, ask: what climate was this built for, and what problem was it solving? If your place doesn’t have that problem, you don’t need that solution.",
        },
      ],
      gist: "Know your climate, play with your microclimates, and translate other people’s ideas instead of copying them.",
    },
    {
      id: "m3-l3",
      title: "Water: slow it, spread it, sink it",
      blurb: "The cheapest place to store water is in the ground. The second cheapest is the tank you already have.",
      ethics: ["earth", "people", "fair"],
      sections: [
        {
          title: "Slow, spread, sink",
          text: "Rain arrives, and then it either runs off (taking soil with it), soaks in, evaporates, or gets used by plants. Permaculture water design is mostly about changing those proportions: slow the water down, spread it out so it has time to soak in, and sink it into the soil where plants can reach it. Mulch, plant cover, gentle slopes and not leaving ground bare and compacted all do this — no digger required.",
        },
        {
          title: "The soil is the biggest tank",
          text: "Healthy soil full of organic matter holds a remarkable amount of water — on most sites, far more than any tank you could afford. Bare, compacted soil sheds rain like a car park. That’s why soil and water are really one topic: every bit of compost and mulch you add is also water storage. If you only remember one thing from this lesson, make it this: cover the soil.",
        },
        {
          title: "Tanks, overflows and neighbours",
          text: "Rain tanks are wonderfully honest: you know exactly how much they hold. Size them from your roof area and your rainfall, not from vibes. Keep gutters clean, and if you plan to drink the water, use a first-flush diverter and check your local health guidance. Always plan the overflow — water dumped against your own foundations is a problem you built yourself. And remember fair share: catch your share, but don’t capture water a creek or a neighbour downhill depends on.",
        },
        {
          title: "Swales, carefully",
          text: "You’ll see swales all over permaculture media: level ditches dug along the contour so water pools and soaks in. In the right place they work well. They are not drains, and they are not for every site — on steep or unstable slopes, or in very wet climates, they can waterlog the ground and even trigger slips. Big earthworks are easy to get wrong and expensive to undo. Watch your water through a season, start small, and get local advice before anyone hires a digger.",
        },
      ],
      gist: "Slow, spread, sink. Cover the soil, plan your overflow, and save the big digging until you’ve watched a few storms.",
    },
  ],
  quiz: [
    {
      q: "Which of these counts as a store of energy in permaculture terms?",
      choices: [
        "A jar of saved seed",
        "A full rain tank",
        "A person who knows how to preserve fruit",
        "All of the above",
      ],
      a: 3,
      why: "Stores come in many forms: water, seed, food, carbon in trees, heat in a wall, and skills in people. All of them hold value for later.",
    },
    {
      q: "Using roof water first for drinking, then letting the overflow water the garden, then top up a pond is an example of:",
      choices: [
        "A cascade — using a resource more than once, highest value first",
        "Wasting water",
        "A swale",
        "Failing the fair share ethic",
      ],
      a: 0,
      why: "That’s Mollison’s rule: use a resource at its highest value, then let it cascade down to the next use — as long as each step is safe and legal.",
    },
    {
      q: "You want winter sun in the house and summer shade. The best tree for the sunny side of the house is usually:",
      choices: [
        "A tall evergreen",
        "A deciduous tree that drops its leaves in autumn",
        "No tree, ever",
        "Whatever grows fastest",
      ],
      a: 1,
      why: "A deciduous tree shades the house in summer and lets winter sun through once its leaves fall. An evergreen blocks the winter sun you wanted.",
    },
    {
      q: "On most sites, the biggest and cheapest place to store water is:",
      choices: [
        "A brand-new plastic tank",
        "The gutters",
        "Healthy soil rich in organic matter",
        "A swimming pool",
      ],
      a: 2,
      why: "Soil full of organic matter holds huge amounts of water. Covering and building the soil is water storage.",
    },
    {
      q: "Which statement about swales is the honest one?",
      choices: [
        "They’re drains that carry water away fast",
        "Every permaculture site needs at least one",
        "They’re level ditches on contour that help in the right place, but can cause trouble on steep or very wet sites",
        "They work best when dug straight downhill",
      ],
      a: 2,
      why: "Swales hold water on the contour so it soaks in. They suit some sites and are risky on others. Watch first, start small, and get local advice.",
    },
  ],
};
