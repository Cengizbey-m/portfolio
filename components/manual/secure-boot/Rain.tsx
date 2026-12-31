import { Guest } from "./Guest";

/** Far more than the frame holds: the page around it may be wider or taller than the picture. Two steps that never line up. */
const DROPS = Array.from({ length: 210 }, (_, i) => [
  Math.round(((i * 0.7549) % 1) * 1720) - 560,
  Math.round(((i * 0.5698) % 1) * 1300) - 700,
  26 + ((i * 31) % 30),
]);

/** What the chapter opens with: a wet night, a lit door, and two boots that decide who goes through it. */
export function Rain() {
  return (
    <figure className="fm-page fm-plate fm-art" data-ink="teal">
      <svg
        viewBox="-76 -20 752 820"
        role="img"
        aria-label="Two enormous yellow rubber boots stand in the rain in front of a small lit door. Little files with cards queue between them and look up."
        stroke="#0f1b2d"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M-700-900h2000V600H-700z" fill="#0a4a52" stroke="none" />
        <path d="M-700 600h2000v900H-700z" fill="#0f6c74" stroke="none" />
        <path d="M-700 600h2000" />
        <g stroke="#1c7f86" strokeWidth="6">
          {DROPS.map(([x, y, length]) => (
            <path key={`${x} ${y}`} d={`M${x} ${y}l${-length / 3} ${length}`} />
          ))}
        </g>
        {/* the door, and the light it throws on the street */}
        <path d="M232 600h136l330 900H-98z" fill="#f2b134" stroke="none" />
        <path d="M214 250h172v350H214z" fill="#a92f1d" strokeWidth="7" />
        <path d="M232 268h136v332H232z" fill="#ffd76a" />
        <path d="M232 268 206 284v332l26-16z" fill="#c8791a" />
        <g fill="#46a79f" strokeWidth="4">
          <path d="M264 306h32v32h-32zM304 306h32v32h-32zM264 346h32v32h-32zM304 346h32v32h-32z" />
        </g>
        <Leg />
        <g transform="translate(600) scale(-1 1)">
          <Leg />
        </g>
        {/* the lock on the right one */}
        <path d="M374 392h152v36H374z" fill="#a92f1d" />
        <path d="M418 446v-38a32 32 0 0 1 64 0v38" fill="none" strokeWidth="20" />
        <path d="M418 446v-38a32 32 0 0 1 64 0v38" fill="none" strokeWidth="9" stroke="#c6d5e0" />
        <path d="M398 440h104v82H398z" fill="#8fa3b5" strokeWidth="6" />
        <path d="M398 440h104v20H398z" fill="#c6d5e0" strokeWidth="0" />
        <circle cx="450" cy="476" r="10" fill="#0f1b2d" />
        <path d="M450 480v20" strokeWidth="8" />
        {/* a voice from far above */}
        <path d="m286 90 14-990 48 990z" fill="#fffaf0" />
        <path d="M190 84h236c8 0 14 6 14 14v64c0 8-6 14-14 14H190c-8 0-14-6-14-14V98c0-8 6-14 14-14z" fill="#fffaf0" />
        <path d="M289 78h56v14h-56z" fill="#fffaf0" stroke="none" />
        <text x="308" y="144" textAnchor="middle" className="art-voice">
          Your card?
        </text>
        <g transform="translate(-14 634) scale(.86)">
          <Guest is="cheat" />
        </g>
        <g transform="translate(140 624) scale(.88)">
          <Guest is="linux" mouth="flat" eyes={[2, -5]}>
            <Umbrella />
          </Guest>
        </g>
        <g transform="translate(272 612) scale(.94)">
          <Guest is="windows" eyes={[4, -6]}>
            <path d="M104 108c14 2 22-6 24-18" fill="none" />
            <path d="M108 40h46v54h-46z" fill="#fffaf0" transform="rotate(8 130 66)" />
            <path d="M118 80h26" strokeWidth="4" transform="rotate(8 130 66)" />
            <circle cx="131" cy="59" r="10" fill="#e5482d" stroke="none" />
          </Guest>
        </g>
        <g transform="translate(452 628) scale(.88)">
          <Guest is="drivers" mouth="shout" eyes={[-2, -6]} />
        </g>
        <g stroke="#6fc7bd" strokeWidth="6">
          <path d="m96 96-14 42M-30 300l-12 36M622 170l-14 42M300 210l-10 30M180 236l-10 30M560 330l-12 36M100 520l-10 28M420 640l-8 24M620 690l-10 30M250 720l-9 26" />
        </g>
      </svg>
    </figure>
  );
}

/** The left leg, from the knee down. The trousers go up as far as the page does. */
function Leg() {
  return (
    <g strokeWidth="7">
      <path d="M62-900h176V76H62z" fill="#22466b" />
      <path d="M150-900V56" stroke="#184a70" strokeWidth="5" />
      <path d="M98 78V32c0-14 28-14 28 0v46" fill="none" strokeWidth="18" />
      <path d="M98 78V32c0-14 28-14 28 0v46" fill="none" strokeWidth="7" stroke="#c8791a" />
      <path d="M74 100h152v520H34c-48 0-62-44-36-78 24-32 62-36 74-72 8-22 6-44 5-66z" fill="#f2b134" />
      <path d="M194 104h29v512h-29z" fill="#dd9420" stroke="none" />
      <path d="M104 134v276c0 46-22 62-52 84" fill="none" stroke="#ffd76a" strokeWidth="16" />
      <path d="M60 62h180v44H60z" fill="#ffc64f" />
      <path d="M-14 596h244v36H0c-20 0-26-20-14-36z" fill="#c8791a" />
      <path d="M22 616v14M62 616v14M102 616v14M142 616v14M182 616v14" strokeWidth="5" />
    </g>
  );
}

function Umbrella() {
  return (
    <g>
      <path d="M16 104c-14 2-24-4-28-14" fill="none" />
      <path d="M-12 96V-26" fill="none" strokeWidth="6" />
      <path d="M-72-6c4-42 30-60 60-60s56 18 60 60c-10-10-30-10-40 0-10-10-30-10-40 0-10-10-30-10-40 0z" fill="#e5482d" />
      <path d="M-32-6c0-30 8-50 20-60 12 10 20 30 20 60" fill="none" strokeWidth="4" />
    </g>
  );
}
