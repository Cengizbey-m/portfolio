# Portfolio: Muhammed Cengiz

[![CI](https://github.com/Cengizbey-m/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Cengizbey-m/portfolio/actions/workflows/ci.yml)

My portfolio at **[muhammedcengiz.vercel.app](https://muhammedcengiz.vercel.app)**: ten projects as ten boxed games on a shelf in
Toronto. The front of a box makes one promise, and the back has to prove it.

![The title screen by night: a skyline, the name, and a menu like the one of an old console game](public/images/this-site/site-1.webp)

Built with Next.js (App Router), React and TypeScript, with Claude Code as a coding assistant. The story of the site itself is on
[the back of its own box](https://muhammedcengiz.vercel.app/projects/this-site).

## What is where

| Route | What it is |
| --- | --- |
| `/` | Title screen, the shelf, experience, skills, contact |
| `/projects`, `/projects/[slug]` | All covers, and the back of each box: pictures, facts, a case study, the version history |
| `/arcade`, `/arcade/[game]` | Six small games for a handheld, with sound off until you ask for it |
| `/manual`, `/manual/tpm`, `/manual/secure-boot` | The Fine Manual: what TPM 2.0 and Secure Boot do, for people who don't program |
| `/resume` | One Letter page. `public/resume.pdf` is printed from it |
| `/replay` | The year in code as a till receipt |
| `/patch-notes` | What changed on this site, and in which commits |
| `/about`, `/contact` | The person, and a form that sends mail |

The site has a day and a night. `lib/sky.ts` works out whether the sun is up in Toronto, before the first paint, and the clock in the
corner overrules it.

## The covers are programs

Every cover is one file in `art/covers`, a function that builds an SVG. `art/press.mjs` holds what they share: four inks, paper
grain, halftone dots, and a second colour that is printed a little out of place.

```bash
npm run covers            # all boxes, or: npm run covers -- cited
npm run share             # the pictures that a link to a page shows
```

Both open the drawings in Chromium, take a picture and pack it, so the site only ever serves pictures.

## The manual runs the real thing

`/manual` explains the switches that games ask people to flip. Every figure does in the browser what the page next to it talks
about:

| Figure | Code |
| --- | --- |
| The clerk signs a paper | `lib/seal.ts`, ECDSA with a key that the browser refuses to hand out |
| The bucket of paint | `lib/mix.ts`, each program is hashed into one SHA-256 value, like a PCR in a real TPM |
| What the game asks | `lib/question.ts`, a fresh number goes in and a signed answer comes back |
| The bouncer | `lib/door.ts`, signatures and fingerprints against a list of names and a list of banned files |
| The BIOS to practise in | `lib/bios.ts`, one function that says what a key does, with the menu paths of `data/boards.ts` |

The texts are in `content/manual`, every chapter ends with its sources, and `e2e/manual.spec.ts` walks through it by keyboard and
by finger.

## Where the numbers come from

| On the page | Source |
| --- | --- |
| Commits, months, streaks | `npm run snapshot` counts my commits in the project folders next to this one and writes `data/activity.json`. Only counts and dates, no messages and no addresses |
| Everything about a project | `data/projects.ts` and `content/projects/<slug>.mdx`, checked against the project's own README and tests |
| Resume | `data/resume.ts`. `npm run resume` prints the page to PDF and refuses anything but one full Letter page |
| Patch notes | `data/patchNotes.ts`, written from this repo's git log |

## Work on it

```bash
npm install
npm run dev               # http://localhost:3000
npm run lint
npm run typecheck
npm test                  # the sun, the barcodes, dates, the puzzle, and whether the activity snapshot adds up
npm run build && npm start
npm run e2e               # every page in a browser, computer and phone, by day and by night, with axe; and all six games
```

The browser tests start the built site by themselves. `BASE_URL` points them at another copy, for example the live one, and
`BROWSER_CHANNEL=chrome` takes the installed Chrome. CI runs all of this on every push, with the actions pinned to commits.
Dependabot keeps the packages current.

## The contact form

It sends mail with [Resend](https://resend.com) when `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` are set. Without
them it says so and offers the address instead.

## Credits

- [Anybody](https://github.com/Etcetera-Type-Co/Anybody) and [Albert Sans](https://github.com/usted/Albert-Sans), both under the SIL
  Open Font License. The licence texts lie next to the font files.
- Covers, skyline, cartridges and icons are drawn in code in this repo. The portrait is an ink drawing of me.
- Pictures of the projects are screenshots of the projects.

TheTripMan's production code stays private. The site shows only screens that every visitor of thetripman.com can see.
