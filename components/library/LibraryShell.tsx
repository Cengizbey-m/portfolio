"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Play, Star, Users, Trophy, Gamepad2 } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { getProjectFacts } from "@/lib/projectStats";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { sfx } from "@/lib/sound";
import { unlock } from "@/lib/achievements";
import { useHydrated } from "@/lib/useHydrated";

type LibraryItem = {
  kind: "project" | "arcade";
  slug: string;
  title: string;
  short: string;
  tags: string[];
  cover?: string;
  liveDemo?: string;
  github?: string;
  caseStudy: string;
  developer: string;
  releaseYear: number;
  /** Shown instead of releaseYear when set, e.g. "Since Aug 2025". */
  releaseLabel?: string;
  /** The main tools, from the project's stack in data/projects.ts. */
  stack?: string[];
};

const ARCADE_ITEMS: LibraryItem[] = [
  {
    kind: "arcade",
    slug: "arcade-snake",
    title: "Commit Snake",
    short:
      "Eat git commits, grow longer, don't crash into your past mistakes. The classic, themed for developers.",
    tags: ["Mini-game", "Arcade"],
    cover: undefined,
    caseStudy: "/library/arcade/snake",
    developer: "Cengiz · Arcade Studio",
    releaseYear: 2025,
  },
  {
    kind: "arcade",
    slug: "arcade-puzzle",
    title: "Slide Puzzle",
    short:
      "Upload any photo and it becomes a sliding tile puzzle. Choose 3x3, 4x4, or 5x5, then slide the pieces back into place.",
    tags: ["Mini-game", "Puzzle"],
    cover: undefined,
    caseStudy: "/library/arcade/puzzle",
    developer: "Cengiz · Arcade Studio",
    releaseYear: 2026,
  },
  {
    kind: "arcade",
    slug: "arcade-whack",
    title: "Whack-a-Bug",
    short:
      "Click bugs before they reach prod. 30 seconds, combos, escalating spawn rate.",
    tags: ["Mini-game", "Reflex"],
    cover: undefined,
    caseStudy: "/library/arcade/whack",
    developer: "Cengiz · Pest Control",
    releaseYear: 2025,
  },
  {
    kind: "arcade",
    slug: "arcade-match",
    title: "Cache Match",
    short:
      "Memory match: flip cards, find the pairs, and clear the board in the fewest moves. Mobile-friendly.",
    tags: ["Mini-game", "Memory"],
    cover: undefined,
    caseStudy: "/library/arcade/match",
    developer: "Cengiz · Arcade Studio",
    releaseYear: 2026,
  },
  {
    kind: "arcade",
    slug: "arcade-shipit",
    title: "Ship It",
    short:
      "Reflex bar. Stop the marker in the deploy zone. Every hit speeds it up and shrinks the window.",
    tags: ["Mini-game", "Reflex"],
    cover: undefined,
    caseStudy: "/library/arcade/shipit",
    developer: "Cengiz · Release Eng",
    releaseYear: 2026,
  },
  {
    kind: "arcade",
    slug: "arcade-echo",
    title: "Packet Echo",
    short:
      "Simon-style sequence memory, themed for networks. Repeat the growing packet pattern.",
    tags: ["Mini-game", "Memory"],
    cover: undefined,
    caseStudy: "/library/arcade/echo",
    developer: "Cengiz · Networking Lab",
    releaseYear: 2026,
  },
];

function projectToItem(p: Project): LibraryItem {
  return {
    kind: "project",
    slug: p.slug,
    title: p.name,
    short: p.short,
    tags: p.tags,
    cover: p.coverImage,
    liveDemo: p.links.liveDemo,
    github: p.links.github,
    caseStudy: p.links.caseStudy,
    // Feather was a team of four, so it says so instead of claiming the whole thing.
    developer: getProjectFacts(p.slug).role.startsWith("Solo") ? "Cengiz" : getProjectFacts(p.slug).role,
    releaseYear: 2025,
    // Real dates from data/projects.ts, not a placeholder year for every project.
    releaseLabel: getProjectFacts(p.slug).year,
    // "Stripe (Checkout, PaymentIntents, signed webhooks)" -> "Stripe": the box is narrow.
    stack: p.stack.slice(0, 4).map((t) => t.split(" (")[0]),
  };
}

// No "Networking" filter: no shipped project carries that tag, so the button
// led to an empty list. Networking lives on the About page as coursework.
const categoryFilters = ["All", "Projects", "Arcade", "Web", "AI/ML"] as const;
type CategoryFilter = (typeof categoryFilters)[number];

function readQueryParam(): string {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

export function LibraryShell() {
  const allItems = React.useMemo<LibraryItem[]>(
    () => [...projects.map(projectToItem), ...ARCADE_ITEMS],
    []
  );
  const hydrated = useHydrated();
  // The store bar's search box lands here as /library?q=term. The term is read
  // once on the client and applied after hydration, so the first client render
  // matches the server HTML. Typing in the search box replaces it.
  const [urlQuery] = React.useState(readQueryParam);
  const [typedQuery, setTypedQuery] = React.useState<string | null>(null);
  const query = typedQuery ?? (hydrated ? urlQuery : "");
  const [category, setCategory] = React.useState<CategoryFilter>("All");
  const [activeSlug, setActiveSlug] = React.useState<string>(allItems[0]?.slug ?? "");

  const filtered = React.useMemo(() => {
    return allItems.filter((it) => {
      if (query) {
        const haystack = `${it.title} ${it.short} ${it.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(query.toLowerCase())) return false;
      }
      if (category === "All") return true;
      if (category === "Projects") return it.kind === "project";
      if (category === "Arcade") return it.kind === "arcade";
      return it.tags.includes(category);
    });
  }, [allItems, query, category]);

  // When a search or filter hides the selected item, select the first match.
  // Adjusted during render rather than in an effect, so there is no extra commit.
  if (filtered.length && !filtered.some((f) => f.slug === activeSlug)) {
    setActiveSlug(filtered[0].slug);
  }

  const active = filtered.find((it) => it.slug === activeSlug) ?? filtered[0];

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-normal leading-tight text-white light:text-foreground sm:text-[30px]">Library</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Shipped projects and playable mini-games. Pick one to see the details.
          </p>
        </div>
        <Link
          href="/library/arcade"
          className="inline-flex h-10 items-center gap-2 rounded-sm border border-[hsl(var(--steam-gold))]/40 bg-[hsl(var(--steam-gold))]/10 px-4 text-sm font-semibold text-[hsl(var(--steam-gold))] transition hover:bg-[hsl(var(--steam-gold))]/20"
        >
          <Gamepad2 className="h-4 w-4" /> Open Arcade
        </Link>
      </header>

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
      <aside className="panel">
        <div className="border-b border-border p-3">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setTypedQuery(e.target.value)}
              placeholder="Search library..."
              className="h-9 w-full rounded-sm bg-black/30 pl-8 pr-3 light:bg-white light:ring-border text-sm text-foreground placeholder:text-muted-foreground/70 ring-1 ring-white/10 focus:outline-none focus:ring-[hsl(var(--steam-link))]"
            />
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <span>Show</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {categoryFilters.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCategory(c);
                  sfx.click();
                }}
                className={cn(
                  "rounded px-2 py-1 text-[11px] font-semibold tracking-wide ring-1 ring-white/10",
                  category === c
                    ? "bg-[hsl(var(--steam-link))]/15 text-[hsl(var(--steam-link))] ring-[hsl(var(--steam-link))]/40"
                    : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <ul className="max-h-[60vh] overflow-y-auto steam-scroll p-1.5">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-xs text-muted-foreground">
              No installs match.
            </li>
          ) : (
            filtered.map((it) => {
              const isActive = it.slug === active?.slug;
              return (
                <li key={it.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSlug(it.slug);
                      sfx.hover();
                    }}
                    className={cn(
                      "flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm",
                      isActive
                        ? "bg-white/10 text-foreground ring-1 ring-white/15"
                        : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                    )}
                  >
                    {it.kind === "arcade" ? (
                      <Gamepad2 className="h-3.5 w-3.5 shrink-0 text-[hsl(var(--steam-gold))]" />
                    ) : (
                      <span className="h-3.5 w-3.5 shrink-0 rounded-sm bg-[hsl(var(--steam-link))]/40 ring-1 ring-white/10" />
                    )}
                    <span className="truncate">{it.title}</span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="border-t border-border p-3 text-[11px] text-muted-foreground">
          {filtered.length} of {allItems.length} installed
        </div>
      </aside>

        {active ? <DetailView item={active} /> : null}
      </div>
    </div>
  );
}

function DetailView({ item }: { item: LibraryItem }) {
  const facts = item.kind === "project" ? getProjectFacts(item.slug) : null;
  const isArcade = item.kind === "arcade";
  return (
    <div className="panel overflow-hidden">
      {/* Hero */}
      <div className="relative h-56 w-full overflow-hidden md:h-72">
        {item.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.cover} alt="" className="h-full w-full object-cover object-top" />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(900px_300px_at_15%_15%,rgba(102,192,244,0.25),transparent_55%),linear-gradient(180deg,rgba(23,26,33,0.9),rgba(27,40,56,0.9))]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--steam-panel))] via-transparent to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[12px] text-muted-foreground">
              {isArcade ? "Arcade game, plays in the browser" : "Project"}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              {item.title}
            </h2>
          </div>
          <PlayButtons item={item} />
        </div>
      </div>

      <div className="grid gap-6 p-4 md:grid-cols-[1fr_220px] md:p-6">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.short}</p>
          {!isArcade && (
            <div className="mt-4">
              <Link
                href={item.caseStudy}
                onClick={() => unlock("open-case-study", { silent: true })}
                className="text-sm text-[hsl(var(--steam-link))] hover:underline"
              >
                Open full case study →
              </Link>
            </div>
          )}

          {facts && (
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <Stat icon={<Users className="h-4 w-4" />} label="Role" value={facts.role} />
              <Stat icon={<Star className="h-4 w-4 text-[hsl(var(--steam-gold))]" />} label="Type" value={facts.type} />
              <Stat icon={<Trophy className="h-4 w-4 text-[hsl(var(--steam-green))]" />} label="Status" value={facts.status} />
              <Stat label="Year" value={facts.year} />
            </div>
          )}
        </div>

        <aside className="space-y-3">
          <Side label="Developer" value={item.developer} />
          <Side label="Release date" value={item.releaseLabel ?? `${item.releaseYear}`} />
          <Side label="Genre" value={item.tags.join(", ") || "Misc"} />
          {item.stack?.length ? <Side label="Built with" value={item.stack.join(", ")} /> : null}
          {item.github ? <Side label="Source" value="Public on GitHub" /> : null}
        </aside>
      </div>
    </div>
  );
}

function PlayButtons({ item }: { item: LibraryItem }) {
  if (item.kind === "arcade") {
    return (
      <div className="flex flex-wrap gap-2">
        <Button asChild>
          <Link href={item.caseStudy} onClick={() => sfx.click()}>
            <Play className="h-4 w-4" /> Play
          </Link>
        </Button>
      </div>
    );
  }
  return (
    <div className="flex flex-wrap gap-2">
      {item.liveDemo ? (
        <Button asChild>
          <a href={item.liveDemo} target="_blank" rel="noreferrer" onClick={() => sfx.click()}>
            <Play className="h-4 w-4" /> Play
          </a>
        </Button>
      ) : null}
      <Button variant="secondary" asChild className="normal-case tracking-normal font-medium">
        <Link href={item.caseStudy} onClick={() => unlock("open-case-study", { silent: true })}>
          Case study
        </Link>
      </Button>
      {item.github ? (
        <Button variant="secondary" asChild className="normal-case tracking-normal font-medium">
          <a href={item.github} target="_blank" rel="noreferrer">
            Workshop (GitHub)
          </a>
        </Button>
      ) : null}
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon?: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-sm border border-border bg-white/5 p-3 ring-1 ring-white/10">
      <p className="flex items-center gap-2 text-[11px] uppercase text-muted-foreground">
        {icon}
        {label}
      </p>
      <p className="mt-1 text-sm text-foreground">{value}</p>
    </div>
  );
}

function Side({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-sm border border-border bg-black/20 p-3 ring-1 ring-white/5 light:bg-muted light:ring-border">
      <p className="text-[11px] uppercase text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 text-sm text-foreground">{value}</p>
    </div>
  );
}
