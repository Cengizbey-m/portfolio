export type Game = { slug: string; name: string; short: string; how: string; ink: string };

/** Six small games. Each one is a component in components/arcade and a drawing in components/arcade/labels.tsx. */
export const games: Game[] = [
  {
    slug: "snake",
    name: "Commit Snake",
    short: "Eat commits, grow a history, and do not run into your past.",
    how: "Steer with the arrow keys or WASD, on a phone with the pad. The space bar pauses.",
    ink: "#5fa05a",
  },
  {
    slug: "match",
    name: "Cache Match",
    short: "Twelve cards, six covers. Find the pairs with as few looks as you can.",
    how: "Turn two cards over. If they show the same cover, they stay.",
    ink: "#f2b134",
  },
  {
    slug: "whack",
    name: "Whack-a-Bug",
    short: "Hit the bugs before they reach production. Leave the features alone.",
    how: "You have 30 seconds. A streak makes every hit worth more. Hitting a feature costs two points, and a bug that gets away ends the streak.",
    ink: "#e5482d",
  },
  {
    slug: "shipit",
    name: "Ship It",
    short: "Drop the box when it is over the truck. The belt only gets faster.",
    how: "Press the button, or the space bar, while the box is over the truck. Every hit speeds the belt up and shrinks the truck. Three misses end the shift.",
    ink: "#6fbde4",
  },
  {
    slug: "echo",
    name: "Packet Echo",
    short: "Four pads play a sequence. Send it back in the same order.",
    how: "Watch, then repeat. Every round adds one more packet, and they come faster.",
    ink: "#f4a9b8",
  },
  {
    slug: "puzzle",
    name: "Slide Puzzle",
    short: "A cover in pieces, or a photo of your own.",
    how: "Press a tile next to the gap to move it there. Every shuffle can be solved. A photo of yours stays in your browser.",
    ink: "#ee7b30",
  },
];
