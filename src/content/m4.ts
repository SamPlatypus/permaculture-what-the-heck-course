import type { Module } from "./types.ts";

export const m4: Module = {
  id: "m4",
  n: 4,
  title: "Soil, compost, and the myth of “away”",
  tagline: "There is no “away”. There’s just somewhere else.",
  summary:
    "Soil is alive, waste is a design flaw, and most of what you throw out is somebody’s lunch. This module covers what soil actually is, the main ways to build it, and how to close loops without making anyone sick.",
  principles: [6],
  image: "media/m4.jpg",
  imageAlt: "Wooden compost bays filled with dark compost and straw",
  tryThis: {
    title: "Bin detective",
    text: "For one week, keep a rough tally of what your household throws out: food scraps, packaging, garden clippings, water down the drain. For each, write where it goes now and one better destination — compost, chickens, a neighbour’s worm farm, a refill shop, or simply not buying it. If a rule or the plumbing blocks you, write that down too. Constraints are part of the design, not an embarrassment.",
  },
  lessons: [
    {
      id: "m4-l1",
      title: "Soil is alive (and it isn’t dirt)",
      blurb: "A crowd of tiny workers living in a mineral skeleton. Treat it accordingly.",
      ethics: ["earth"],
      sections: [
        {
          title: "What soil actually is",
          text: "Soil is ground-up rock, air, water and organic matter — plus an astonishing crowd of living things: bacteria, fungi, worms, insects and more. A single teaspoon of healthy soil can hold hundreds of millions of bacteria and metres of fungal threads. Plants don’t just sit in soil; they trade with it, swapping sugars from their roots for nutrients that soil life unlocks. Treat soil like inert dirt and you end up paying for everything it would have done for free.",
        },
        {
          title: "Texture vs structure",
          text: "Texture is the mix of sand, silt and clay, and it’s basically fixed. Structure is how those particles clump together — and that you can change. Roots, organic matter and soil life build a crumbly structure; compaction and over-digging break it down. Try the jar test: half-fill a jar with soil, top it up with water, shake hard and leave it. Sand settles first, then silt, with clay settling last on top (give it a day or two). You now know your texture, for the price of a jar.",
        },
        {
          title: "pH, and the urge to buy stuff",
          text: "pH measures how acidic or alkaline your soil is, and it affects which nutrients plants can get at. It’s worth testing — cheap kits exist — before you add lime or anything else. But here’s the honest bit: lots of “nutrient problems” are really water problems, compaction, or soil with no organic matter in it. Fix those first. A bag of something from the garden centre is rarely the whole answer.",
        },
        {
          title: "Cover it, feed it, don’t stomp on it",
          text: "Bare soil bakes, blows away, washes off and starves its residents. So the beginner’s soil rules are short: keep it covered with plants or mulch; feed it organic matter such as compost and leaves; don’t dig more than you need to; and don’t walk or drive on growing areas, especially when they’re wet. Make paths and stick to them. Honestly, that’s most of it.",
        },
      ],
      gist: "Soil is a living community. Cover it, feed it, and stop stepping on it.",
    },
    {
      id: "m4-l2",
      title: "Compost, mulch, and chop-and-drop",
      blurb: "Several good methods. Zero holy ones.",
      ethics: ["earth", "people"],
      sections: [
        {
          title: "Hot, cold and worms",
          text: "Hot compost is a well-mixed pile of “greens” (fresh scraps, grass clippings, manure) and “browns” (dry leaves, straw, cardboard), kept damp and turned so it heats up and breaks down in one to three months. Cold compost is a pile you add to and mostly ignore; it gets there in six months to a year or more. Worm farms handle kitchen scraps in small spaces, even apartments. None of these is the One True Method. Pick the one that suits your space, your volume of scraps, and how much effort you’ll actually put in.",
        },
        {
          title: "Sheet mulching",
          text: "Want a garden bed where there’s currently lawn or weeds? Sheet mulch it. Lay down plain cardboard (tape and plastic removed) with generous overlaps, soak it, add a layer of compost or well-rotted manure, then a thick layer of mulch such as straw or leaves. Keep it moist, wait a few months, and plant into it. No digging. Keep mulch away from plant stems and tree trunks, and in wet, slug-heavy springs, check it hasn’t become a slug hotel.",
        },
        {
          title: "Chop and drop",
          text: "The simplest fertility trick there is: when you prune soft, leafy growth, leave it where it falls as mulch. The nutrients go back to the same spot and you skip the wheelbarrow. Some plants are grown partly for this — comfrey is a favourite, though plant it somewhere you want it forever, because it’s very hard to get rid of. Don’t drop diseased material, weeds that are setting seed, or anything that will happily take root again. Lazy is good. Careless isn’t.",
        },
        {
          title: "Nitrogen fixers, honestly",
          text: "Legumes such as beans, peas, clover and wattles host bacteria in their roots that pull nitrogen out of the air. Great — but they mostly share it when their leaves, roots or prunings break down, not by beaming it to the neighbours while they’re alive. So cut them back now and then, or chop the spent bean plants into the bed. You’ll often see nitrogen fixers sold as magic. They’re useful, not magic.",
        },
      ],
      gist: "Compost, mulch and chop-and-drop all do the same job: feed the soil life. Pick the method you’ll actually keep doing.",
    },
    {
      id: "m4-l3",
      title: "There is no “away”",
      blurb: "Every output is an input somewhere. The question is whether it’s somewhere good.",
      ethics: ["earth", "people", "fair"],
      sections: [
        {
          title: "Waste is a design flaw",
          text: "When we throw something “away”, it doesn’t vanish. It goes to landfill, a waterway, an incinerator, or someone else’s problem. Permaculture treats waste as a resource that hasn’t found a use yet — or as a sign the design is missing a connection. Food scraps belong in the compost or the chickens. Autumn leaves belong on the soil. Producing no waste doesn’t mean producing nothing; it means every output has a good destination.",
        },
        {
          title: "Start by looking in the bin",
          text: "The easiest waste audit is to look at what your household actually throws out over a week: food scraps, packaging, garden clippings, water down the drain. For each, ask where it goes now and where it could go instead. Some answers are easy (compost). Some are blocked by rules or plumbing — fine, write that down. Some are really about buying less in the first place. “A stitch in time saves nine” applies here too: fix small leaks while they’re small.",
        },
        {
          title: "Greywater: carefully",
          text: "Greywater is the used water from showers, baths and washing machines. In some places you can use it on the garden — on fruit trees and ornamentals, not on salad leaves you’ll eat raw. Use plant-friendly detergents, and don’t store it: untreated greywater goes foul quickly, and most guidelines say use it within a day. Kitchen water is greasier and riskier, and usually excluded. The rules vary a lot by country and council, and some places ban it outright. Check yours before you touch a pipe.",
        },
        {
          title: "The toilet question",
          text: "Yes, permaculture talks about human waste too, because those nutrients came from the soil in the first place. But this is where enthusiasm has to meet public health. Pathogens are real, and so are the laws. The responsible options are an approved system — a properly installed composting toilet where that’s legal — or the regular sewer, not a DIY experiment near your vegetables. This course won’t give you a recipe, on purpose. Containment, time and the regulations are the design.",
        },
      ],
      gist: "There is no “away”. Give every output a good destination — and when an output could make people sick, follow the rules.",
    },
  ],
  quiz: [
    {
      q: "Soil “texture” refers to:",
      choices: [
        "How crumbly and clumpy the soil is",
        "The mix of sand, silt and clay",
        "How many worms live in it",
        "How acidic or alkaline it is",
      ],
      a: 1,
      why: "Texture is the sand–silt–clay mix, and it barely changes. Structure — the crumbliness — is what you can improve with roots, organic matter and less compaction.",
    },
    {
      q: "Which is the best everyday rule for healthy soil?",
      choices: [
        "Dig it over thoroughly every month",
        "Keep it bare so weeds can’t grow",
        "Keep it covered, feed it organic matter, and avoid compacting it",
        "Add fertiliser whenever a plant looks sad",
      ],
      a: 2,
      why: "Covering, feeding and not compacting the soil supports the living community that does most of the work for you.",
    },
    {
      q: "To sheet mulch a patch of lawn, you would typically:",
      choices: [
        "Spray it, then dig it up",
        "Cover it permanently with black plastic",
        "Pour compost on top and plant straight into the grass",
        "Lay cardboard, add compost or manure, top with thick mulch, and keep it moist",
      ],
      a: 3,
      why: "Cardboard smothers the grass, compost feeds the soil, and mulch on top holds in moisture. After a few months you can plant into it — no digging.",
    },
    {
      q: "Nitrogen-fixing plants like beans and clover mostly make their nitrogen available to other plants:",
      choices: [
        "When their leaves, roots or prunings break down",
        "Instantly, through the air",
        "Only if you also add fertiliser",
        "Never — it’s a myth",
      ],
      a: 0,
      why: "The nitrogen is held in the plant itself. It becomes available as that plant material breaks down, which is why cutting nitrogen fixers back helps.",
    },
    {
      q: "Which use of greywater is the most responsible?",
      choices: [
        "Storing laundry water for a week, then watering lettuce with it",
        "Using shower water the same day on fruit trees, with plant-friendly soap, after checking local rules",
        "Pouring greasy kitchen water onto seedlings",
        "Ignoring local rules, because reusing water is eco-friendly",
      ],
      a: 1,
      why: "Use it quickly, keep it off edible leaves, choose detergents carefully, and follow local rules. Stored greywater goes foul fast.",
    },
  ],
};
