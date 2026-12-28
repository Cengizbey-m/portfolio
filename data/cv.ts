/** Work, school and certificates. The resume has its own wording in data/resume.ts. */

export type Post = {
  where: string;
  as: string;
  when: string;
  place: string;
  what: string;
  /** The box that tells the rest. */
  slug: string;
};

export const experience: Post[] = [
  {
    where: "TheTripMan",
    as: "Full-Stack Developer",
    when: "Aug 2025 to now",
    place: "Remote, Ontario",
    what: "The only engineer of the booking and payments platform behind thetripman.com. I built it, I deploy it, and I am the one they call when something is off.",
    slug: "thetripman",
  },
  {
    where: "Puuffy Bakery & Ice Cream",
    as: "Web Developer",
    when: "May 2026 to now",
    place: "Toronto",
    what: "Built the shop's first website before it opened, relaunched it for the opening, and keep it running since.",
    slug: "puffy",
  },
  {
    where: "Sheridan College",
    as: "Advanced Diploma, Software Development and Network Engineering",
    when: "Finished Aug 2026",
    place: "Oakville",
    what: "Three years of software with the network underneath. My capstone team placed first of more than fifty.",
    slug: "capstone-ai-finance",
  },
];

export const coursework = [
  "AI and Machine Learning with Python",
  "Database Design, Database Management",
  ".NET and C#, Advanced .NET",
  "Enterprise Java, Data Structures in C",
  "iOS and Advanced iOS",
  "Cloud Systems, Cloud-Enabled Networks",
  "Linux and UNIX, Computer and Network Security",
  "3D Game Development",
];

export const certificates = [
  { name: "AWS Academy Graduate, Cloud Developing", year: "2025" },
  { name: "CCNA IP Addressing and Subnetting", year: "2023" },
  { name: "IPv6 Fundamentals, APNIC", year: "2023" },
  { name: "Introduction to Cybersecurity, Cisco", year: "2023" },
];

/** Word for word from a signed letter that can be shown on request. Only real, verifiable words go here. */
export const quote = {
  words:
    "Mr. Cengiz has consistently demonstrated a high level of technical expertise, professionalism, reliability, and commitment. His contributions have been valuable to the continued operation and growth of our platform.",
  who: "Bekir Ozel",
  what: "Owner of TheTripMan and Trvoo, in a signed letter from July 2026",
};
