import type { Module } from "./types.ts";

export const m2: Module = {
  id: "m2",
  n: 2,
  title: "Thinking like a designer",
  tagline: "Needs, yields, zones and sectors: the bit that makes it design, not shopping.",
  summary:
    "Permaculture’s real trick isn’t any one plant or gadget — it’s where you put things and how they connect. This module gives you the core design tools: needs-and-yields thinking, zones, sectors, and the order to make decisions in.",
  principles: [3, 7, 8],
  image: "media/m2.jpg",
  imageAlt: "Chickens scratching through fallen fruit under apple trees",
  tryThis: {
    title: "Draw your zones and arrows",
    text: "Get out your ugly map from Module 1. Draw a line along the path you walk most days, and shade in your real zone 1 around it. Then add arrows for sectors: where the winter sun comes from, where the strongest wind blows from, where water runs in heavy rain, and one uninvited extra (noise, a view, a nosy neighbour). Finally, find one thing you use every day that’s in the wrong place — and one thing you could move this week.",
  },
  lessons: [
    {
      id: "m2-l1",
      title: "Needs, yields, and the chicken problem",
      blurb: "Everything in a design wants things, gives things, and does things. Write all three down.",
      ethics: ["earth", "people"],
      sections: [
        {
          title: "Three columns",
          text: "Take any element in a design — a chicken, a rain tank, a fruit tree, a teenager — and make three lists. Needs: what it requires to thrive. Yields: what it produces. Behaviours: what it does whether you like it or not. This humble table is one of the most useful things permaculture teaches, and it works on everything from a herb pot to a household budget.",
        },
        {
          title: "The chicken problem",
          text: "A chicken needs food, water, shelter, grit, a dust bath and protection from foxes. It yields eggs, manure, pest control and a free soil-scratching service. Its behaviour? It will scratch up your freshly planted seedlings with total commitment. Skip the behaviour column and you’ll learn it the hard way. Fill it in and you might put the chickens exactly where you want scratching done — say, clearing an old bed before planting.",
        },
        {
          title: "Connect, don’t collect",
          text: "The good stuff happens when one thing’s yield meets another thing’s need. Kitchen scraps feed the chickens; chicken manure feeds the compost; compost feeds the garden. A yield that goes nowhere is a waste problem waiting to happen. A need you can only meet by driving to the shop is a leak. A permaculture design is mostly the arrows between the boxes, not the boxes. A garden full of great plants that don’t connect is a collection, not a design.",
        },
        {
          title: "Many jobs, many backups",
          text: "Two rules of thumb. First, each element should do more than one job: a hedge can be a windbreak, a bird habitat and a source of fruit. Second, every important job should be covered by more than one element: garden water might come from a tank, from mulch that holds moisture, and from the shape of the ground, so one failure isn’t a disaster. It’s “don’t put all your eggs in one basket”, applied to everything — including the eggs.",
        },
      ],
      gist: "List what each thing needs, gives and does — then place things so one’s output becomes another’s input.",
    },
    {
      id: "m2-l2",
      title: "Zones: put things where your feet already go",
      blurb: "Organise by how often you visit, not by how it looks on a plan.",
      ethics: ["people", "earth"],
      sections: [
        {
          title: "Zones are about attention",
          text: "Zones are permaculture’s way of asking: how often do you go there? Things you use or tend every day go closest to where you already are. Things that need less attention go further out. It sounds obvious, and yet plenty of people put the vegetable patch at the far end of the yard and then wonder why it’s full of weeds and slugs. Out of sight, out of mind, out of salad.",
        },
        {
          title: "Zones 0 to 5, quickly",
          text: "Zone 0 is the house (and, many teachers say, you). Zone 1 is right outside the door: herbs, salad, the things you pick daily. Zone 2 gets a visit every few days: fruit trees, chickens, the compost. Zone 3 is the bigger stuff on a farm — main crops and pasture. Zone 4 is semi-wild: firewood, foraging, timber. Zone 5 is wild land you mostly leave alone and learn from. Most people only have zones 0 to 2, and that’s completely fine.",
        },
        {
          title: "Your zones will be wonky",
          text: "Books draw zones as neat rings. Real ones aren’t. They follow doors, paths, slopes and habits. If you walk past the side fence every morning on the way out, that’s zone 1 — even if it’s further from the house than the back corner you never visit. Draw your zones around where you actually go, not where a compass says they should be.",
        },
        {
          title: "Small spaces count",
          text: "On a balcony, zone 1 might be the pot of parsley by the kitchen door and zone 2 the tomatoes in the sunny corner. In a share house it might be a windowsill. You don’t need land to use zones; you need to notice where your attention already goes and put the high-maintenance things there. Renters, apartment dwellers and community gardeners: this is for you too.",
        },
      ],
      gist: "Put the things you use most closest to you. Your daily path is your zone 1.",
    },
    {
      id: "m2-l3",
      title: "Sectors, and what to decide first",
      blurb: "Sun, wind, water and fire turn up whether you planned for them or not.",
      ethics: ["earth", "people", "fair"],
      sections: [
        {
          title: "Sectors: stuff that arrives uninvited",
          text: "Sectors are the energies that come into your place from outside: sun, wind, rain, frost, fire risk, flooding, noise, a nice view, an ugly view, the neighbour’s cat. You don’t control them, but you can catch them, block them or steer them. Draw them on your map as arrows or wedges: where the winter sun comes from, where the cold wind blows, where water runs when it storms.",
        },
        {
          title: "Which way is the sun?",
          text: "Outside the tropics, the winter sun sits low in the southern sky if you’re in the northern hemisphere, and low in the northern sky if you’re in the southern hemisphere. That one fact decides a lot: where sun-loving plants go, which windows warm the house, and where a tall tree would cast winter shade you’d regret. Plenty of gardening advice quietly assumes one hemisphere. Check which one it was written for before you copy anyone’s plan. (Yes, people really do get this wrong.)",
        },
        {
          title: "Hard-to-change things first",
          text: "An Australian farmer and engineer, P. A. Yeomans, ranked the parts of a landscape by how hard they are to change: climate first, then the shape of the land, water, access roads, trees, buildings, fences — and, surprisingly, soil last, because you really can improve soil within a few years. The lesson: make decisions about the permanent things first. Don’t build a shed where water floods every winter and then try to fix it with plants.",
        },
        {
          title: "Patterns before details",
          text: "It’s tempting to start with the fun part: choosing plants. Resist. Work out the big patterns first — sun, water, wind, paths, zones — and pick the particular plants and products last. A list of a hundred exciting varieties isn’t a design; it’s a wish list. The plants will be happier, and so will you, if they’re going somewhere that actually suits them.",
        },
      ],
      gist: "Map what comes in from outside, decide the permanent things first, and choose plants last.",
    },
  ],
  quiz: [
    {
      q: "In a needs–yields–behaviours table, which belongs in a chicken’s “behaviours” column?",
      choices: [
        "Laying eggs",
        "Needing clean water",
        "Scratching up freshly planted seedlings",
        "Producing manure for compost",
      ],
      a: 2,
      why: "Eggs and manure are yields; water is a need. Behaviours are what it does regardless of your plans — and a chicken scratches. Design for that, and the scratching becomes a service instead of a disaster.",
    },
    {
      q: "Which is the best example of “connect, don’t collect”?",
      choices: [
        "Buying every plant on a recommended list",
        "Keeping each part of the garden fenced off on its own",
        "Buying fertiliser for every bed every month",
        "Feeding kitchen scraps to chickens, and their manure to the compost",
      ],
      a: 3,
      why: "One element’s output becomes another’s input. That loop is the design; a pile of unconnected parts is a collection.",
    },
    {
      q: "Zone 1 is best defined as:",
      choices: [
        "The places you visit and tend most often, usually close to where you are",
        "Exactly one metre around the house",
        "The wild area you leave alone",
        "Wherever the soil happens to be best",
      ],
      a: 0,
      why: "Zones are about how often you visit. Zone 1 is your daily path — herbs and salad by the door — even if it isn’t a neat circle.",
    },
    {
      q: "On Yeomans’ scale of permanence, which of these is the easiest to change?",
      choices: ["Climate", "The shape of the land", "Where water flows", "Soil"],
      a: 3,
      why: "It surprises people, but soil can be improved within a few years with organic matter and care. Climate and landform you’re basically stuck with, so decide around those first.",
    },
    {
      q: "You live in southern Australia and find a great English garden plan that puts the sunniest beds along the south fence. You should:",
      choices: [
        "Copy it exactly — sun is sun",
        "Flip it: in the southern hemisphere, the sunny side is to the north",
        "Put everything in full shade to be safe",
        "Ignore the sun and go by soil colour",
      ],
      a: 1,
      why: "Winter sun comes from the north in the southern hemisphere. Advice written for the other hemisphere needs flipping before you use it.",
    },
  ],
};
