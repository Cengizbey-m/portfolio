export const profile = {
  // Identity
  displayName: "Cengiz",
  realName: "Muhammed Cengiz",
  role: "Full-Stack Developer",
  headline: "Full-stack developer with a networking background",
  // Two concrete facts, no adjectives. Every claim here has a case study behind it.
  tagline:
    "I'm the developer behind thetripman.com, the booking and payments platform for a brand with a 1.7M-follower audience. My capstone team placed first of 50+ at Sheridan, and my part was finding an authentication hole in our live API and building the fix.",
  location: "Greater Toronto Area, Canada",
  country: "Canada",

  // Availability
  status: {
    label: "Open to full-time roles",
    sublabel: "GTA or remote",
    accent: "online" as const,
  },
  availability: {
    value: "Available now",
    detail: "Full-time software developer",
    workAuth: "Canadian Permanent Resident",
    responseTime: "Replies within a day",
  },

  // Education
  education: {
    program: "Software Development & Network Engineering (SDNE)",
    school: "Sheridan College",
    grad: "Aug 2026",
    status: "Graduated",
    honour: "Capstone ranked #1 of 50+ projects at the 2026 showcase",
  },

  // Steam-flavored profile chrome. The level is not stored here: it is
  // computed from data/badges.ts with Steam's XP curve (lib/level.ts).
  avatarUrl: "/steam/avatar.jpg",
  // Empty → ProfileHero renders a clean CSS-gradient banner (no baked-in text).
  bannerUrl: "",
  background: {
    // Steam-like "profile background" behind the home page. Toronto's skyline,
    // "City skyline" from Mixkit (mixkit.co/free-stock-video/city-skyline-1640),
    // Mixkit Stock Video Free License: commercial or personal use, no credit
    // required. Checked 22 Dec 2026. The clip it replaced had no known source.
    type: "video" as "image" | "video",
    src: "/Background-images/toronto-skyline-mixkit-1640.mp4",
  },

  // Links, surfaced prominently for recruiters
  links: {
    github: "https://github.com/Cengizbey-m",
    linkedin: "https://www.linkedin.com/in/muhammed-cengiz/",
    email: "muhammedcengiz2778@gmail.com",
    resume: "/resume",
    resumePdf: "/resume.pdf",
  },

  featuredProjectSlug: "thetripman",
} as const;
