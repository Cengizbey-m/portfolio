const INKS = ["#e5482d", "#f2b134", "#6fbde4", "#f7ecd6", "#5fa05a", "#f4a9b8"];

/** Paper in the inks of the covers, once, and only for people who like movement. */
export function confetti(pieces = 90) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const sky = document.createElement("div");
  sky.setAttribute("aria-hidden", "true");
  sky.style.cssText = "position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:60";
  document.body.append(sky);
  const falls = Array.from({ length: pieces }, (_, i) => {
    const piece = document.createElement("i");
    piece.style.cssText = `position:absolute;top:-24px;left:${Math.random() * 100}%;width:9px;height:15px;background:${INKS[i % INKS.length]}`;
    sky.append(piece);
    const turn = 360 + Math.random() * 720;
    return piece.animate([{ transform: "none" }, { transform: `translate(${Math.random() * 120 - 60}px, 106vh) rotate(${turn}deg)` }], {
      duration: 1900 + Math.random() * 1500,
      delay: Math.random() * 500,
      easing: "cubic-bezier(0.3, 0.2, 0.7, 1)",
      fill: "both",
    }).finished;
  });
  void Promise.all(falls).then(() => sky.remove());
}
