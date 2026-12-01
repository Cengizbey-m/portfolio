export type NotificationKind = "achievement" | "friend" | "update" | "sale";

export type StaticNotification = {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  /** Relative time string (kept stable for SSR) */
  when: string;
  href?: string;
};

// Every item points somewhere worth reading. No filler ("you've been added as
// a friend"), no emoji.
export const staticNotifications: StaticNotification[] = [
  {
    id: "n-tripman-payments",
    kind: "update",
    title: "Case study: payments on TheTripMan",
    body: "How a booking confirms only when Stripe says the payment succeeded, and why a missed webhook can't strand a paid customer.",
    when: "new",
    href: "/projects/thetripman",
  },
  {
    id: "n-capstone",
    kind: "achievement",
    title: "Achievement: Ranked #1 of 50+",
    body: "Feather was judged first overall at Sheridan's 2026 capstone showcase. A year-long build, graded 97/100.",
    when: "new",
    href: "/projects/capstone-ai-finance",
  },
  {
    id: "n-bloom",
    kind: "update",
    title: "Bloom is live",
    body: "A cloud-synced life planner with Google sign-in, offline support, and sync across every device.",
    when: "today",
    href: "/projects/bloom",
  },
  {
    id: "n-arcade",
    kind: "achievement",
    title: "Arcade is open",
    body: "Six mini-games, including a slide puzzle you can load your own photo into.",
    when: "today",
    href: "/library/arcade",
  },
  {
    id: "n-hire",
    kind: "sale",
    title: "Available for full-time work",
    body: "Graduated in August 2026. Canadian PR, no sponsorship needed, GTA or remote.",
    when: "ongoing",
    href: "/store",
  },
];
