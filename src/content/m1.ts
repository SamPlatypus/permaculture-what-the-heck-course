import type { Module } from "./types.ts";

export const m1: Module = {
  id: "m1",
  n: 1,
  title: "So what the heck is it?",
  tagline: "A design system, three ethics, and a lot of looking.",
  summary:
    "Before any compost or chickens: what permaculture actually is, where the word came from, the three ethics everything else hangs on, and why the first skill is simply paying attention.",
  principles: [1],
  image: "media/m1.jpg",
  imageAlt: "A wooden farm gate with a muddy path worn through the grass",
  tryThis: {
    title: "Twenty minutes of staring",
    text: "Pick one real place — a backyard, a balcony, a park bench, a nature strip. Sit there for twenty minutes without your phone. Write down what’s moving (wind, water, light, people, animals), what’s growing without anyone’s help, where the sun and shade fall, and one thing you wanted to “fix” before you understood why it’s like that. Bonus round: who else uses this place?",
  },
  lessons: [
    {
      id: "m1-l1",
      title: "It’s a design system, not a garden style",
      blurb: "Where the word came from, what it means, and what it definitely isn’t.",
      ethics: ["earth", "people"],
      sections: [
        {
          title: "The short answer",
          text: "Permaculture is a way of designing places — gardens, homes, farms, even whole neighbourhoods — so they meet people’s needs without wrecking the living systems they depend on. That’s it. It’s not a type of plant, a look, or a membership card. The core idea is that you get better results by arranging things so they help each other, instead of fighting nature and then paying for the fight in fertiliser, water bills and sore backs.",
        },
        {
          title: "Where the word came from",
          text: "Two Australians, Bill Mollison and David Holmgren, coined it in Tasmania in the mid-1970s. It started as “permanent agriculture” — farming that doesn’t use itself up — and widened into “permanent culture”, because it turns out you can’t design how food is grown without also designing how people live, share and decide things. Their first book, Permaculture One, came out in 1978. Mollison’s doorstop of a Designers’ Manual followed in 1988, and Holmgren’s twelve design principles in 2002.",
        },
        {
          title: "What it isn’t",
          text: "It isn’t only for people with acreage: a balcony, a rented backyard or a shared community garden bed all count. It isn’t a fixed recipe either — a plan that thrives in tropical Queensland can flop in Scotland. And it isn’t a science in the lab-coat sense. It’s a design framework, and some of what gets said in its name (miracle plant pairings, food forests that “need no work”) is more enthusiasm than evidence. You’re allowed to be curious and sceptical at the same time. That’s actually the right setting.",
        },
        {
          title: "Who did it first (not them)",
          text: "Honesty check: most of what permaculture teaches wasn’t invented in the 1970s. Indigenous and peasant farmers around the world have run layered home gardens, water-harvesting systems and mixed plantings for centuries — think of the chinampas, the farmed wetland beds of the Valley of Mexico; the Three Sisters of maize, beans and squash in North America; or the many-storeyed home gardens of Kerala and Kilimanjaro. Permaculture’s contribution was to gather patterns like these into a design method you can learn. Worth knowing, and worth crediting.",
        },
      ],
      gist: "Permaculture is a method for designing places that feed people and keep the land alive — built, honestly, on a lot of much older wisdom.",
    },
    {
      id: "m1-l2",
      title: "Three ethics (the bit everything hangs on)",
      blurb: "Earth care, people care, fair share — and how to use them as a filter.",
      ethics: ["earth", "people", "fair"],
      sections: [
        {
          title: "Earth care",
          text: "Look after the soil, water, air and all the living things you didn’t plant — not as scenery behind your project, but as the thing that keeps it running. A garden that produces a huge harvest by killing its own soil is like a business that turns a profit by selling its furniture. It looks great until about next year.",
        },
        {
          title: "People care",
          text: "Look after people: you, your household, your neighbours, and whoever has to maintain the thing once the novelty wears off. This is where a lot of lovely designs quietly fail. If a garden needs four hours of watering a week and nobody has four spare hours, it isn’t a sustainable garden. It’s a guilt generator.",
        },
        {
          title: "Fair share",
          text: "Take what you need, set limits, and pass the surplus on — back to the soil, to other people, to other creatures. Mollison’s original wording talked about limits to consumption and population; most teachers now use Holmgren’s phrase, fair share. The useful version is about your own consumption, not about policing anyone else’s family. Got twenty kilos of zucchini? Congratulations: you’ve discovered fair share in its most urgent form.",
        },
        {
          title: "Use them as a filter",
          text: "The ethics aren’t a poster for the shed wall. They’re a checklist for every idea. Before you dig a pond, ask: does it harm the land (earth care)? Does it suit the people who’ll live beside it, mosquitoes and all (people care)? Does it take water a neighbour downhill relies on (fair share)? If an idea fails one of the three, it isn’t a good idea yet — however good it looks in someone’s photos.",
        },
      ],
      gist: "Earth care, people care, fair share. Run every bright idea through all three before you fall in love with it.",
    },
    {
      id: "m1-l3",
      title: "Look before you dig",
      blurb: "Observation: the cheapest, slowest, most useful tool you’ve got.",
      ethics: ["earth", "people"],
      sections: [
        {
          title: "The land is already talking",
          text: "Every place is constantly reporting on itself. Trees leaning away from the wind. A soggy patch that’s always greener. Moss on one side of a wall. A path worn through the lawn because that’s where people actually walk. Plants that turned up uninvited. None of this is mysterious — it’s evidence. Learning to notice it is the first and most important permaculture skill, and it costs nothing.",
        },
        {
          title: "Your taste isn’t data",
          text: "Beginners (all of us) want to fix things straight away: tidy the scruffy corner, rip out the “weeds”, plant the tree from the catalogue. Wait. That scruffy corner might be where birds nest, or where water soaks in after a storm. Those weeds might be telling you the soil is compacted. The classic advice is to watch a place through a full year of seasons before making big changes. If you can’t wait a year, at least wait long enough to be surprised.",
        },
        {
          title: "People are part of the site",
          text: "Observation includes people. Who uses this space? Who cooks? How much time do they really have — not on an ideal weekend, but on a wet Tuesday? What do they actually eat? What’s been tried before and failed? A design for imaginary people with unlimited time and enthusiasm is fiction. Ask the questions, and write the answers down in their words, not yours.",
        },
        {
          title: "Make an ugly map",
          text: "Grab some paper and sketch your space: the boundaries, which way is north, buildings, big trees, taps, where water goes when it rains, the paths you really walk. Mark what you don’t know with question marks. It will be ugly. That’s fine. An honest messy map beats a beautiful wrong one — and you’ll keep adding to it in the next two modules.",
        },
      ],
      gist: "Watch first, change later. The place and the people in it will tell you most of what you need to know, if you let them.",
    },
  ],
  quiz: [
    {
      q: "Permaculture is best described as:",
      choices: [
        "A design approach for meeting people’s needs while keeping living systems healthy",
        "A list of plants that should always be grown together",
        "Organic gardening with a fancier name",
        "A certification brand owned by one company",
      ],
      a: 0,
      why: "It’s a design method first. Particular plants, gardens and techniques come later, and they change from place to place.",
    },
    {
      q: "Layered home gardens, water harvesting and mixed plantings mostly:",
      choices: [
        "Were invented in Tasmania in the 1970s",
        "Draw on practices Indigenous and traditional farmers have used for centuries",
        "Came out of modern laboratory research",
        "Were designed for large commercial farms",
      ],
      a: 1,
      why: "Mollison and Holmgren organised these ideas into a design method, but many of the techniques are far older. Chinampas, the Three Sisters and tropical home gardens are classic examples.",
    },
    {
      q: "Which of these is NOT one of the three permaculture ethics?",
      choices: ["Earth care", "People care", "Fair share", "Maximum yield"],
      a: 3,
      why: "The three ethics are earth care, people care and fair share. A big harvest is nice, but chasing yield at the expense of the soil or of people fails the ethics.",
    },
    {
      q: "A friend wants to dig a big pond that would catch most of the water that currently trickles down to a neighbour’s garden. Which ethic does that mainly fail?",
      choices: [
        "None — ponds attract wildlife, so they pass every ethic",
        "Earth care, because ponds are unnatural",
        "Fair share",
        "People care, but only for the friend",
      ],
      a: 2,
      why: "Taking most of a shared resource that someone downhill relies on fails fair share. Catch your share and leave the rest flowing.",
    },
    {
      q: "You’ve just moved somewhere with a “messy” corner of the yard. The most permaculture-ish first move is to:",
      choices: [
        "Clear it straight away so you can start fresh",
        "Watch it for a while: what water, wildlife, sun and people do there",
        "Plant a fruit tree in it, because fruit trees are always good",
        "Cover it with gravel to keep things tidy",
      ],
      a: 1,
      why: "Observe before you change. A “messy” corner might be habitat, a drainage spot, or a sign of compacted soil. You can’t know until you’ve watched.",
    },
  ],
};
