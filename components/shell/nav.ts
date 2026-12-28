/** The five words on top of every page. */
export const NAV = [
  { href: "/projects", label: "Projects", hint: "ten boxes, most of them run right now" },
  { href: "/about", label: "About", hint: "who made these, and how he got here" },
  { href: "/arcade", label: "Arcade", hint: "six small games for the break" },
  { href: "/contact", label: "Contact", hint: "answers within a day" },
  { href: "/resume", label: "Resume", hint: "one page, also as a PDF" },
] as const;

export const isHere = (path: string, href: string) => path === href || path.startsWith(`${href}/`);
