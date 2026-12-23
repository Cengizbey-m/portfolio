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
    id: "n-v4",
    kind: "update",
    title: "Patch notes: v4",
    body: "Two public projects in the library, a level computed from real badges, and activity read from git.",
    when: "new",
    href: "/patch-notes",
  },
  {
    id: "n-cited",
    kind: "update",
    title: "Cited is on GitHub",
    body: "An AI agent for Canadian compliance law that checks every citation and quote before it answers.",
    when: "new",
    href: "/projects/cited",
  },
  {
    id: "n-landlord",
    kind: "update",
    title: "LANdlord is on GitHub",
    body: "A gaming lounge system whose CI ships a broken release to Kubernetes and rolls it back with no failed requests.",
    when: "new",
    href: "/projects/landlord",
  },
  {
    id: "n-tripman-payments",
    kind: "update",
    title: "Case study: payments on TheTripMan",
    body: "How a booking confirms only when Stripe says the payment succeeded, and why a missed webhook can't strand a paid customer.",
    when: "this month",
    href: "/projects/thetripman",
  },
  {
    id: "n-capstone",
    kind: "achievement",
    title: "Achievement: Ranked #1 of 50+",
    body: "Feather was judged first overall at Sheridan's 2026 capstone showcase. A year-long build, graded 97/100.",
    when: "summer",
    href: "/projects/capstone-ai-finance",
  },
  {
    id: "n-hire",
    kind: "sale",
    title: "Open to full-time work",
    body: "Graduated in August 2026. Canadian PR, no sponsorship needed, GTA or remote.",
    when: "ongoing",
    href: "/store",
  },
];
