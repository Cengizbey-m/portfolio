/**
 * Day or night on this site is the real one over Toronto, unless the visitor picked a side.
 *
 * `isDay` has to stand on its own, without imports or outer names: its source is also part of the script that runs
 * before the first paint.
 */
export function isDay(at: Date): boolean {
  const rad = Math.PI / 180;
  const days = at.getTime() / 86_400_000 - 10_957.5; // since noon on 1 January 2000, UTC
  const anomaly = (357.529 + 0.98560028 * days) * rad;
  const longitude = (280.459 + 0.98564736 * days + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * rad;
  const tilt = 23.439 * rad;
  const declination = Math.asin(Math.sin(tilt) * Math.sin(longitude));
  const ascension = Math.atan2(Math.cos(tilt) * Math.sin(longitude), Math.cos(longitude));
  const hourAngle = (280.4606 + 360.9856474 * days - 79.3832) * rad - ascension;
  const latitude = 43.6532 * rad;
  const height = Math.asin(
    Math.sin(latitude) * Math.sin(declination) + Math.cos(latitude) * Math.cos(declination) * Math.cos(hourAngle),
  );
  return height > -0.833 * rad; // the upper edge of the sun, seen through the air
}

/** Where a visitor's own choice is kept: "day" or "night". */
export const SKY_KEY = "sky";

/** Runs inside <head>, so that no page is ever painted in the wrong light first. */
export const skyScript = `(() => {
  let sky = null;
  try { sky = localStorage.getItem("${SKY_KEY}"); } catch {}
  const day = sky ? sky === "day" : (${isDay.toString()})(new Date());
  document.documentElement.classList.toggle("light", day);
})()`;
