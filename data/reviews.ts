export type Review = {
  author: string;
  role: string;
  recommended: boolean;
  hoursOnRecord: number;
  body: string;
  postedAgo: string;
  helpful: number;
  funny: number;
  /**
   * True only when a real, named person actually said these words and it can be
   * produced on request. Everything else here is a Steam-style joke, and the
   * section header says so. Never set this on something invented.
   */
  verified?: boolean;
};

// The verified one is a real quote, word for word from a signed letter, and is
// reproducible on request. The other is a server, so nobody mistakes it for a
// person. Never add a joke review written as a human (a "Hiring Manager" one
// used to sit here and made the real quote look less real), and never add an
// unverified quote attributed to an identifiable person.
export const reviews: Review[] = [
  {
    author: "Bekir Ozel",
    role: "Owner, TheTripMan & Trvoo",
    recommended: true,
    hoursOnRecord: 0,
    body: "Mr. Cengiz has consistently demonstrated a high level of technical expertise, professionalism, reliability, and commitment. His contributions have been valuable to the continued operation and growth of our platform.",
    postedAgo: "Signed engagement letter, July 2026",
    helpful: 0,
    funny: 0,
    verified: true,
  },
  {
    author: "Production Server",
    role: "Online since August 2025",
    recommended: true,
    hoursOnRecord: 2160,
    body: "He set me up properly. Logs are clean, env vars are sane, secrets aren't in git. I'd let him push to main again.",
    postedAgo: "Posted from /var/log",
    helpful: 1024,
    funny: 256,
  },
];
