import type { GlossaryEntry, Principle } from "./types.ts";

/** Words you’ll meet in this course and in permaculture circles generally. */
export const glossary: GlossaryEntry[] = [
  {
    term: "Permaculture",
    definition:
      "A way of designing places — gardens, homes, farms, communities — so they meet people’s needs while keeping living systems healthy. Coined by Bill Mollison and David Holmgren in the 1970s, from “permanent agriculture” and later “permanent culture”.",
    module: "m1",
  },
  {
    term: "The three ethics",
    definition:
      "Earth care (look after the living world), people care (look after people, including you), and fair share (set limits and pass surplus on). Every idea should pass all three.",
    module: "m1",
  },
  {
    term: "Observation",
    definition:
      "Watching a place — and the people in it — before changing it. The first and cheapest permaculture tool.",
    module: "m1",
  },
  {
    term: "Element",
    definition:
      "Any single thing in a design: a plant, an animal, a tank, a path, a building, a person.",
    module: "m2",
  },
  {
    term: "Needs, yields and behaviours",
    definition:
      "A three-column way of describing any element: what it requires, what it produces, and what it does whether you like it or not.",
    module: "m2",
  },
  {
    term: "Zone",
    definition:
      "An area grouped by how often you visit it. Zone 0 is the house; zone 1 is your daily path; zones 2–4 get less attention the further out they are; zone 5 is wild.",
    module: "m2",
  },
  {
    term: "Sector",
    definition:
      "An energy that comes into your place from outside — sun, wind, fire, flood, noise, a view. You can catch, block or steer it, but not schedule it.",
    module: "m2",
  },
  {
    term: "Scale of permanence",
    definition:
      "P. A. Yeomans’ ranking of landscape features from hardest to easiest to change: climate, landform, water, access, trees, buildings, fences, soil. Decide the permanent things first.",
    module: "m2",
  },
  {
    term: "Store",
    definition:
      "Anything that holds energy or value for later: water in a tank or the soil, carbon in trees, heat in a wall, food in a pantry, seed in a jar, skills in a person.",
    module: "m3",
  },
  {
    term: "Cascade",
    definition:
      "Using a resource more than once, at its highest value first — for example roof water for drinking, then the overflow for the garden.",
    module: "m3",
  },
  {
    term: "Microclimate",
    definition:
      "A small area with slightly different conditions from its surroundings: a warm wall, a frost pocket, a sheltered corner.",
    module: "m3",
  },
  {
    term: "Contour",
    definition: "A line across a slope that stays at the same height all the way along.",
    module: "m3",
  },
  {
    term: "Swale",
    definition:
      "A level ditch and mound dug along the contour to hold water so it soaks in. Not a drain, and not right for every site.",
    module: "m3",
  },
  {
    term: "Greywater",
    definition:
      "Used water from showers, baths and washing machines. Can sometimes go on gardens, quickly and carefully, where local rules allow.",
    module: "m4",
  },
  {
    term: "Soil texture",
    definition: "The proportion of sand, silt and clay in a soil. It barely changes.",
    module: "m4",
  },
  {
    term: "Soil structure",
    definition:
      "How soil particles clump together. Roots, organic matter and soil life improve it; compaction and over-digging damage it.",
    module: "m4",
  },
  {
    term: "Mulch",
    definition:
      "A covering on top of soil — straw, leaves, wood chips, prunings — that holds moisture, feeds soil life and suppresses weeds.",
    module: "m4",
  },
  {
    term: "Sheet mulching",
    definition:
      "Building a garden bed on top of lawn or weeds with layers of cardboard, compost and mulch, instead of digging.",
    module: "m4",
  },
  {
    term: "Compost",
    definition:
      "Decomposed organic matter. Hot compost is mixed and turned and finishes in months; cold compost is left alone and takes longer; worm farms use worms.",
    module: "m4",
  },
  {
    term: "Chop and drop",
    definition: "Cutting soft plant growth and leaving it where it falls as mulch.",
    module: "m4",
  },
  {
    term: "Nitrogen fixer",
    definition:
      "A plant, usually a legume, whose root bacteria take nitrogen from the air. It mostly becomes available to other plants as the fixer’s leaves, roots and prunings break down.",
    module: "m4",
  },
  {
    term: "Guild",
    definition:
      "A group of plants (and sometimes animals) arranged around a central element, where each member does a useful job.",
    module: "m5",
  },
  {
    term: "Food forest",
    definition:
      "A planting that copies a forest’s layers — canopy, small trees, shrubs, herbs, groundcovers, roots and vines — using edible and useful plants. It takes years, and it still needs work.",
    module: "m5",
  },
  {
    term: "Polyculture / monoculture",
    definition:
      "Growing many kinds of plants together, versus a large area of just one. Monocultures are easy to harvest and easy to lose.",
    module: "m5",
  },
  {
    term: "Companion planting",
    definition:
      "Growing particular plants together for mutual benefit. Some pairings have clear reasons behind them; many popular claims have little evidence.",
    module: "m5",
  },
  {
    term: "Integrated pest management (IPM)",
    definition:
      "A step-by-step approach to pests: identify, prevent by design, invite predators, use barriers and hand removal, and only then consider targeted controls.",
    module: "m5",
  },
  {
    term: "Edge effect",
    definition:
      "The tendency of boundaries between two habitats — water and land, forest and field — to be especially rich in life.",
    module: "m5",
  },
  {
    term: "Succession",
    definition:
      "The natural sequence from bare ground to pioneer plants, shrubs and eventually forest. Each stage prepares the way for the next.",
    module: "m5",
  },
  {
    term: "Pioneer species",
    definition:
      "Fast, tough plants that colonise bare or disturbed ground first. Often called weeds; often doing a repair job.",
    module: "m5",
  },
  {
    term: "PDC",
    definition:
      "Permaculture Design Course (or Certificate). Traditionally at least 72 hours of teaching, ending in a real design you present. This course is not one.",
  },
];

/**
 * David Holmgren’s twelve design principles (2002), each with a plain-English
 * gloss. The module list shows which ones this course touches.
 */
export const principles: Principle[] = [
  { n: 1, name: "Observe and interact", plain: "Look properly before you change anything." },
  { n: 2, name: "Catch and store energy", plain: "Save the free stuff — sun, rain, gluts — for later." },
  { n: 3, name: "Obtain a yield", plain: "Make sure it actually feeds you, early and often." },
  {
    n: 4,
    name: "Apply self-regulation and accept feedback",
    plain: "Notice what isn’t working and change course.",
  },
  {
    n: 5,
    name: "Use and value renewable resources and services",
    plain: "Lean on things that regrow and processes that keep running.",
  },
  { n: 6, name: "Produce no waste", plain: "Give every output a good destination." },
  { n: 7, name: "Design from patterns to details", plain: "Big picture first, plant list last." },
  { n: 8, name: "Integrate rather than segregate", plain: "Put things where they can help each other." },
  { n: 9, name: "Use small and slow solutions", plain: "Start small enough to finish, then grow." },
  { n: 10, name: "Use and value diversity", plain: "Don’t put all your eggs in one basket." },
  {
    n: 11,
    name: "Use edges and value the marginal",
    plain: "The in-between bits are often the richest.",
  },
  {
    n: 12,
    name: "Creatively use and respond to change",
    plain: "Change will come; design for it and work with it.",
  },
];
