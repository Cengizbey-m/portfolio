const INK = "#0f1b2d";

type Props = {
  /** Holds out a hand for the card, puts it up, or points a thumb at the door. */
  pose: "asks" | "stops" | "lets";
};

/** Secure Boot in person, 300 by 420, feet at the bottom. Dressed for a hard night, with boots that nobody mentions. */
export function Bouncer({ pose }: Props) {
  return (
    <g stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M96 280h48v60H96zM156 280h48v60h-48z" fill="#0b1522" />
      <Boots />
      {/* the jacket */}
      <path d="M58 156c0-36 24-58 60-62h64c36 4 60 26 60 62l-14 146H72z" fill="#22466b" />
      <path d="M124 94h52l-26 84z" fill="#fffaf0" />
      <path d="M143 104h14l7 44-14 16-14-16z" fill="#e5482d" strokeWidth="4" />
      <path d="m124 94-20 22 24 12-8 14 30 40M176 94l20 22-24 12 8 14-30 40" fill="#22689b" strokeWidth="4" />
      <path d="M150 182v118" strokeWidth="4" />
      <circle cx="162" cy="214" r="5" fill="#f2b134" strokeWidth="3" />
      <circle cx="162" cy="246" r="5" fill="#f2b134" strokeWidth="3" />
      {/* the head */}
      <path d="M128 78h44v20c-8 10-36 10-44 0z" fill="#e3cfa8" />
      <circle cx="117" cy="54" r="9" fill="#f7ecd6" />
      <circle cx="183" cy="54" r="9" fill="#f7ecd6" />
      <path d="M118 40c0-24 12-36 32-36s32 12 32 36v24c0 16-12 26-32 26s-32-10-32-26z" fill="#f7ecd6" />
      <path d="M130 16c6-6 14-8 20-8" stroke="#fffaf0" strokeWidth="6" />
      <path d="M120 44h60v7c0 12-8 17-15 17-8 0-12-6-15-13-3 7-7 13-15 13-7 0-15-5-15-17z" fill={INK} strokeWidth="4" />
      <path d="m131 50 7 9M165 50l7 9" stroke="#6fbde4" strokeWidth="3" />
      <path d="M139 79h22" strokeWidth="4" />
      <path d="M186 60c9 2 0 8 6 12s-5 7 1 11-4 6 0 11" fill="none" strokeWidth="3" />
      {/* the arm with the list */}
      <path d="M232 128c22 10 30 44 28 74-1 18-12 30-30 34l-34 4-4-28 28-6c4-1 6-4 6-8l-4-40z" fill="#22466b" />
      <path d="M150 196h64l6 82h-64z" fill="#c8791a" transform="rotate(-6 184 236)" />
      <path d="M157 206h52l5 66h-52z" fill="#fffaf0" strokeWidth="4" transform="rotate(-6 184 236)" />
      <path d="M172 190h24v12h-24z" fill="#8fa3b5" strokeWidth="4" transform="rotate(-6 184 236)" />
      <path d="M170 224h30M171 236h30M172 248h20" strokeWidth="3" transform="rotate(-6 184 236)" />
      <path
        d="M196 214c-10-2-20 0-22 6s4 8 12 8c-6 2-6 10 2 10-4 4 0 10 8 9 10 0 18-4 20-12v-18z"
        fill="#f7ecd6"
        strokeWidth="4"
      />
      {pose === "asks" ? (
        <>
          <path d="M66 128c-20 10-30 34-30 62 0 14 6 22 18 24l24-4-4-26 14-30z" fill="#22466b" />
          <path d="M66 184 8 190l2 26 60 2z" fill="#22466b" />
          <path
            d="M12 188-2 186c-8-2-12 0-26 2-8 1-8 9 0 9l8 1-14 3c-8 2-6 11 2 10l8-1c-6 3-3 10 4 9l32-4z"
            fill="#f7ecd6"
            strokeWidth="4"
          />
        </>
      ) : pose === "stops" ? (
        <>
          <path d="M70 126c-20 4-44 12-66 14l4 34c28 2 56 0 74-8z" fill="#22466b" />
          <path
            d="M8 138-2 132v-26c0-8-10-8-11 0l-1 12-1-24c0-9-12-9-12 0v22l-3-18c-1-9-13-8-12 1l2 22-5-10c-4-8-14-4-11 4 5 16 8 30 14 42 6 10 16 16 28 16l22 2z"
            fill="#f7ecd6"
            strokeWidth="4"
          />
        </>
      ) : (
        <>
          <path d="M66 128c-20 10-30 40-26 68 2 14 12 22 26 20l54-12-6-30-36 6 6-22z" fill="#22466b" />
          <path
            d="M112 170c8-4 20-4 28-2l24-10c8-3 12 6 5 10l-16 9c6 2 6 9 0 10 4 3 2 9-4 9 2 5-2 8-8 8-10 1-18 0-24-4z"
            fill="#f7ecd6"
            strokeWidth="4"
          />
        </>
      )}
    </g>
  );
}

/** What is left at the door when Secure Boot is off. */
export function Boots() {
  return (
    <g stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <Boot />
      <g transform="translate(300) scale(-1 1)">
        <Boot />
      </g>
    </g>
  );
}

/** The left one. Rubber, yellow, waterproof. */
function Boot() {
  return (
    <g>
      <path d="M88 312h60v90H70c-14 0-18-12-10-22 6-8 16-10 24-14 4-2 6-6 5-12z" fill="#f2b134" />
      <path d="M100 326v36c0 6-4 10-10 13" fill="none" stroke="#ffd76a" strokeWidth="6" />
      <path d="M84 306h68v14H84z" fill="#ffc64f" />
      <path d="M56 396h92v12H60c-6 0-8-8-4-12z" fill="#c8791a" />
    </g>
  );
}
