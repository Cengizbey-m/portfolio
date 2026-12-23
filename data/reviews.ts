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

// A real quote, word for word from a signed letter, reproducible on request.
// Only real, verifiable words go here. Joke reviews (a "Hiring Manager" one,
// later a "Production Server" one) used to sit next to it and made the real
// quote look less real, so they were taken out. Never add an unverified quote
// attributed to an identifiable person.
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
];
