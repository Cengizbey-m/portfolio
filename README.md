# Portfolio: Muhammed Cengiz

[![CI](https://github.com/Cengizbey-m/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Cengizbey-m/portfolio/actions/workflows/ci.yml)

My portfolio at [muhammedcengiz.vercel.app](https://muhammedcengiz.vercel.app), built to look and work like a Steam
account. The profile, the store pages, the badges, the patch notes and Year in Code all follow
real Steam layouts, and every number on them comes from something you can check: git history, the project repos or the
resume. The case study for the site itself is at [/projects/this-site](https://muhammedcengiz.vercel.app/projects/this-site).

Built with Next.js (App Router), TypeScript and Tailwind CSS. The later redesigns, this one included, were built with
Claude Code as a coding assistant.

## Site map

| Route | What it is |
| --- | --- |
| `/` | Profile: level, featured project, projects, recent activity, skills, about, comments, hiring facts |
| `/projects/[slug]` | A Steam store page per project: screenshots, case study (MDX), patch notes, system requirements, phone check, achievements |
| `/library`, `/library/arcade` | Catalog of projects, and an arcade with six browser mini-games |
| `/store` | "Hire me", as a Steam store page |
| `/badges` | Every badge with the month it was earned, and how the level is worked out |
| `/patch-notes` | The site's own history, each entry linked to its commits |
| `/replay` | Year in Code 2026: commits by month and by project, with a table view |
| `/resume`, `/contact`, `/about` | Resume and PDF, contact form, full bio |

`/community` and `/projects` redirect into the profile and library respectively.

## Where the numbers come from

| On the page | Source |
| --- | --- |
| Commit counts and Recent Activity | `npm run snapshot` reads the git history of each project and writes `data/activity.json` (counts only, no messages or emails) |
| The level | Worked out from the badges with Steam's XP curve, in `lib/level.ts` |
| Badges | `data/badges.ts`, one real event each, with its month |
| Patch notes | `data/patchNotes.ts`, written from this repo's git log |
| Phone ratings | Each live site opened at 375 px on the date shown; "Unknown" means nobody checked |
| Build line in the footer | The commit Vercel built, injected at build time in `next.config.ts` |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test           # node:test: the level curve, the date helpers, and checks that the activity snapshot adds up
npm run build
npm run snapshot   # refresh data/activity.json from the sibling project folders
```

CI runs lint, type checks, the unit tests and a production build on every push (`.github/workflows/ci.yml`, actions pinned to commit SHAs).
Dependabot keeps npm packages and the actions current.

## Where to edit content

- `data/profile.ts`: name, role, status, links
- `data/cv.ts`: bio, education, certificates, timeline
- `data/projects.ts`: every project's facts, requirements, phone check and patch notes; case studies live in `content/projects/<slug>.mdx`
- `data/badges.ts`, `data/patchNotes.ts`, `data/skills.ts`, `data/reviews.ts`

## Resume PDF

The resume is not a hand-made PDF. It is generated from source:

- Content lives in `data/resume.ts`
- Layout lives in `components/resume/ResumeDocument.tsx`
- `/resume/print` renders the bare sheet, `/resume` embeds `public/resume.pdf`

To regenerate `public/resume.pdf` after editing content, run the dev server and
print the print view headlessly:

```bash
chrome --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf=public/resume.pdf http://localhost:3000/resume/print
```

Any Chromium works (`msedge` is fine). `--no-pdf-header-footer` is required, or
the browser stamps a date, URL, and page number onto the sheet.

Two things to preserve when editing:

- **Sizes are in points, not pixels.** A printed page is measured in points, so
  `9.2pt` puts 9.2pt on paper regardless of pixel ratio. `T` at the top of
  `ResumeDocument.tsx` is the single tuning knob for density.
- **The sheet must stay on one page.** Check it before regenerating: open
  `/resume/print` and compare the sheet height to A4 (1123px at 96dpi).

  ```js
  const h = document.querySelector('.resume-sheet').getBoundingClientRect().height;
  console.log((h / (297 / 25.4 * 96) * 100).toFixed(1) + '% of A4');
  ```

  Aim for 96 to 98%. At 100% a one-line reflow silently spills onto page two.

## Contact form (Resend)

The contact form sends email via Resend if you configure environment variables.

Local: create `.env.local`

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=your_resend_key
CONTACT_TO_EMAIL=your.email@example.com
CONTACT_FROM_EMAIL=onboarding@resend.dev
```

Production (Vercel): Project → Settings → Environment Variables → add the same keys.

## Deploy to Vercel

1. Push this repo to GitHub
2. In Vercel, click **New Project** → import the repo
3. Set Environment Variables (optional):
   - `NEXT_PUBLIC_SITE_URL` = your production URL (e.g. `https://your-domain.com`)
   - Resend vars if you want the form to send email
4. Deploy

## Credits

- Badge emblems: icons by [Lorc](https://lorcblog.blogspot.com) and [Delapouite](https://delapouite.com) from
  [game-icons.net](https://game-icons.net), licensed [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
  Recoloured and set into drawn badge shapes; the paths live in `components/steam/badgeArt.ts`.
- Home background: "City skyline" (Toronto) from [Mixkit](https://mixkit.co/free-stock-video/city-skyline-1640/),
  used under the [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree).
- Typeface: [Albert Sans](https://fonts.google.com/specimen/Albert+Sans), SIL Open Font License, served by
  `next/font` from this site.
- The layout and colours are styled after Steam, which belongs to Valve. This site is not affiliated with Valve, and it
  uses none of Steam's artwork or fonts.

## A note on TheTripMan

Its production code stays private. The portfolio only shows safe screenshots and high-level architecture notes.
