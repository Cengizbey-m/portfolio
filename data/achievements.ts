export type Achievement = { id: string; game?: string; title: string; how: string; hidden?: boolean };

/** Won in the arcade, kept in the visitor's own browser. */
export const achievements: Achievement[] = [
  { id: "play-snake", game: "snake", title: "Snake charmer", how: "Play a round of Commit Snake." },
  { id: "snake-score-50", game: "snake", title: "Long history", how: "Eat 50 commits in one round." },
  { id: "play-puzzle", game: "puzzle", title: "In pieces", how: "Start a Slide Puzzle." },
  { id: "puzzle-solved", game: "puzzle", title: "Picture perfect", how: "Put a scrambled picture back together." },
  { id: "puzzle-hard", game: "puzzle", title: "Fifteen and rising", how: "Solve one with 4 by 4 tiles or more." },
  { id: "play-whack", game: "whack", title: "Pest control", how: "Play a round of Whack-a-Bug." },
  { id: "whack-30", game: "whack", title: "Senior QA", how: "Score 30 in one round." },
  { id: "play-memory", game: "match", title: "Warm cache", how: "Play a round of Cache Match." },
  { id: "memory-win", game: "match", title: "Cache hit", how: "Clear the whole board." },
  { id: "play-reflex", game: "shipit", title: "On the clock", how: "Play a round of Ship It." },
  { id: "reflex-streak", game: "shipit", title: "Friday deploy", how: "Hit the zone five times in a row." },
  { id: "play-echo", game: "echo", title: "Listening", how: "Play a round of Packet Echo." },
  { id: "echo-master", game: "echo", title: "Low latency", how: "Repeat eight packets in a row." },
  { id: "manual-bios", title: "First boot", how: "Open the BIOS in the Fine Manual and set the right switch." },
  { id: "konami", title: "Up up down down", how: "You knew the code.", hidden: true },
];
