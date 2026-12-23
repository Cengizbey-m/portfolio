/**
 * Steam's level curve: each of the first ten levels costs 100 XP, each of the
 * next ten costs 200, the ten after that 300, and so on.
 */
export function xpForLevelUp(level: number) {
  return 100 * (Math.floor(level / 10) + 1);
}

export function levelFromXp(xp: number) {
  let level = 0;
  let spent = 0;
  while (spent + xpForLevelUp(level) <= xp) {
    spent += xpForLevelUp(level);
    level += 1;
  }
  return { level, intoLevel: xp - spent, toNext: xpForLevelUp(level) - (xp - spent) };
}

// Steam colours a level badge by its tens digit.
const LEVEL_COLORS = [
  "#9b9b9b", // 0-9
  "#c02942", // 10-19
  "#d95b43", // 20-29
  "#fecc23", // 30-39
  "#467a3c", // 40-49
  "#4e8ddb", // 50-59
  "#7652c9", // 60-69
  "#c252c9", // 70-79
  "#542437", // 80-89
  "#997c52", // 90-99
];

export function levelColor(level: number) {
  return LEVEL_COLORS[Math.min(9, Math.max(0, Math.floor(level / 10)))];
}
