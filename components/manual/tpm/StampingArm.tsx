/** The clerk's hand with the stamp, in the coordinates of the booth in Fig. 1.1. */
export function StampingArm() {
  return (
    <g stroke="#0f1b2d" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M300 296c-4-30 4-50 26-66l22 16c-14 14-18 30-14 50z" fill="#e5482d" />
      <path d="M318 226 332 214l24 18-10 16z" fill="#fffaf0" />
      <path d="M338 206h22v26h-22z" fill="#c8791a" />
      <path d="M324 232h50c5 0 7 3 7 7v11h-64v-11c0-4 2-7 7-7z" fill="#c8791a" />
      <path d="M317 250h64v9h-64z" fill="#e5482d" />
      <circle cx="349" cy="184" r="14" fill="#c8791a" />
      <path d="M328 204c0-7 4-10 11-10h20c8 0 11 5 9 9 5 2 5 9 0 11 3 5-1 10-8 10h-20c-8 0-12-6-12-20z" fill="#f7ecd6" />
      <path d="M368 203h-15M368 214h-15" fill="none" strokeWidth="3.500" />
    </g>
  );
}
