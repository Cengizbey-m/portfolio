"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { profile } from "@/data/profile";
import { sfx } from "@/lib/sound";
import { unlock } from "@/lib/achievements";
import { fireConfetti } from "@/lib/confetti";

// Plain statements, each with something on the site that backs it. Written as
// a list like a Steam "About this game" section, not an icon-card grid.
const features = [
  {
    title: "Ships the whole feature.",
    body: "Schema, API, interface and deploy. On thetripman.com all of that has been one person, me, since August 2025.",
  },
  {
    title: "Supports what I ship.",
    body: "When a payment or an email goes missing on a live platform, I trace it through the logs and the database to the cause and explain the fix to the owner.",
  },
  {
    title: "Tests the running system.",
    body: "On Feather I probed the live API instead of trusting the code, and that is how a header anyone could forge turned up.",
  },
  {
    title: "Knows the network underneath.",
    body: "Subnetting, IPv6, Linux and network security, from a diploma in software development and network engineering.",
  },
];

// Real screenshots from shipped work, used as the store gallery.
const screenshots = [
  "/images/tripman/tm-1.webp",
  "/images/feather/ft-1.webp",
  "/images/landlord/ll-1.webp",
  "/images/cited/ct-1.webp",
  "/images/bloom/bl-1.webp",
  "/images/puffy/pf-1.webp",
  "/images/tripman/tm-2.webp",
];

export function StoreHero() {
  const [inCart, setInCart] = React.useState(false);
  const [wishlisted, setWishlisted] = React.useState(false);

  function addToCart() {
    sfx.click();
    setInCart(true);
    unlock("add-to-cart");
  }

  function checkout() {
    sfx.unlock();
    fireConfetti(120);
    unlock("checkout");
    if (typeof window !== "undefined") {
      window.location.href = `mailto:${profile.links.email}?subject=Hiring%20enquiry%20for%20Muhammed%20Cengiz&body=Hi%20Cengiz%2C%0A%0AI%20came%20through%20your%20portfolio.%20I%27d%20like%20to%20talk%20about%3A%0A%0A-%20%5Brole%5D%0A-%20%5Bteam%20and%20stack%5D%0A-%20%5Bnext%20step%5D%0A%0AThanks!`;
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <nav aria-label="Breadcrumb" className="text-[12px] text-muted-foreground">
          <Link href="/library" className="hover:text-white light:hover:text-foreground">
            All Projects
          </Link>
          <span className="px-1.5">&gt;</span>
          <span>Developers</span>
          <span className="px-1.5">&gt;</span>
          <span>Muhammed Cengiz</span>
        </nav>
        <h1 className="mt-1 text-[26px] font-normal leading-tight text-white light:text-foreground sm:text-[30px]">
          Hire Muhammed Cengiz
        </h1>
        <p className="mt-0.5 text-[14px] text-[#90ba3c] light:text-[hsl(var(--steam-green))]">Available now, full-time, GTA or remote</p>
      </header>
      <p className="max-w-[70ch] text-[15px] leading-[1.6] text-subtle-foreground light:text-muted-foreground">
        Full-stack developer in the Greater Toronto Area. Sheridan College graduate whose capstone
        was ranked first out of more than fifty projects. I build and maintain a live booking and
        payments platform for a brand with a 1.7M-follower audience. Canadian permanent resident,
        available for full-time work now.
      </p>

      {/* Hero: screenshots + buy box */}
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <ProjectMedia gallery={screenshots} title="Cengiz" />

        <aside className="space-y-3">
          <div className="panel overflow-hidden">
            <div className="border-b border-black/30 p-3">
              <p className="text-[12px] text-muted-foreground">Product</p>
              <p className="text-[16px] text-white light:text-foreground">Cengiz, full-stack edition</p>
            </div>

            <div className="p-3">
              <div className="flex items-center gap-2">
                <span className="rounded-[2px] bg-[hsl(var(--steam-green))]/25 px-1.5 py-0.5 text-[12px] text-[#a4d007] light:text-[hsl(var(--steam-green))]">
                  No visa
                </span>
                <span className="text-xs text-muted-foreground">sponsorship needed</span>
                <span className="ml-auto text-2xl font-extrabold tracking-tight text-foreground">
                  Canadian <span className="text-sm font-medium text-muted-foreground">PR</span>
                </span>
              </div>
              <p className="mt-2 text-[12px] text-muted-foreground">
                Includes: over a year on a live payments platform, a capstone that placed first of
                50+, and two public repos with CI.
              </p>

              <div className="mt-3 flex flex-col gap-2">
                {!inCart ? (
                  <button type="button" onClick={addToCart} className="steam-btn-green h-10 text-[15px]">
                    Add to Cart
                  </button>
                ) : (
                  <button type="button" onClick={checkout} className="steam-btn-green h-10 text-[15px]">
                    Purchase for myself (opens email)
                  </button>
                )}
                <Button
                  variant="secondary"
                  onClick={() => {
                    setWishlisted((v) => !v);
                    sfx.click();
                  }}
                  className="normal-case tracking-normal font-medium"
                >
                  {wishlisted ? "On your wishlist" : "Add to your wishlist"}
                </Button>
                <Button variant="secondary" asChild className="normal-case tracking-normal font-medium">
                  <Link href="/contact">Send a message</Link>
                </Button>
                <Button variant="secondary" asChild className="normal-case tracking-normal font-medium">
                  <Link href="/resume">View resume</Link>
                </Button>
              </div>

              {inCart && (
                <p className="mt-3 rounded-sm bg-[hsl(var(--steam-green))]/15 p-2 text-[11px] text-[hsl(var(--steam-green))] ring-1 ring-[hsl(var(--steam-green))]/30">
                  Added to cart. Hit checkout when you&rsquo;re ready. It just opens an email.
                </p>
              )}
            </div>
          </div>

          {/* Steam's review summary, filled with the one review that is real */}
          <div className="panel p-3">
            <p className="text-[12px] uppercase text-muted-foreground">
              Critic score: <span className="normal-case text-[hsl(var(--steam-link))]">Ranked #1 of 50+</span>
            </p>
            <p className="mt-1.5 text-[13px] leading-5 text-subtle-foreground light:text-muted-foreground">
              Judged first overall at Sheridan&rsquo;s 2026 capstone showcase after a year of work. Graded 97/100.
            </p>
          </div>

          {/* Tags */}
          <div className="panel p-3">
            <p className="text-[12px] text-muted-foreground">
              Popular user-defined tags for this product:
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              {[
                "Full-stack",
                "Next.js",
                "TypeScript",
                "React",
                "Node.js",
                "PostgreSQL",
                "Stripe",
                "Docker",
                "Networking",
                "Canadian PR",
                "Available now",
              ].map((t) => (
                <span key={t} className="steam-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* About this product */}
      <section className="panel p-4">
        <h2 className="steam-heading">About this product</h2>
        <p className="mt-3 text-[15px] leading-[1.65] text-subtle-foreground light:text-muted-foreground">
          A full-stack developer whose code already takes real payments. I built the booking and
          payments platform behind thetripman.com and still maintain it, launched Bloom with offline
          sync across devices, and on a capstone judged first of more than fifty, I found an
          authentication hole in our live API and built the fix. Two newer projects are public, so
          you can read them end to end: <Link href="/projects/cited" className="text-[hsl(var(--steam-link))] hover:underline">Cited</Link> and{" "}
          <Link href="/projects/landlord" className="text-[hsl(var(--steam-link))] hover:underline">LANdlord</Link>.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-[1.6] text-subtle-foreground marker:text-[hsl(var(--steam-link))] light:text-muted-foreground">
          {features.map((f) => (
            <li key={f.title}>
              <span className="font-semibold text-foreground">{f.title}</span> {f.body}
            </li>
          ))}
        </ul>
      </section>

      {/* System requirements */}
      <section className="panel p-4">
        <h2 className="steam-heading">System requirements</h2>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div className="rounded-[2px] bg-black/20 p-3 light:bg-muted">
            <p className="text-[12px] uppercase text-foreground">Minimum:</p>
            <ul className="mt-2 space-y-1 text-[13px] text-subtle-foreground light:text-muted-foreground">
              <li><span className="text-muted-foreground">Role:</span> full-time developer, junior or new grad</li>
              <li><span className="text-muted-foreground">Location:</span> Greater Toronto Area, or remote</li>
              <li><span className="text-muted-foreground">Sponsorship:</span> not needed, Canadian permanent resident</li>
              <li><span className="text-muted-foreground">Start:</span> available now</li>
            </ul>
          </div>
          <div className="rounded-[2px] bg-black/20 p-3 light:bg-muted">
            <p className="text-[12px] uppercase text-foreground">Recommended:</p>
            <ul className="mt-2 space-y-1 text-[13px] text-subtle-foreground light:text-muted-foreground">
              <li><span className="text-muted-foreground">Stack:</span> TypeScript, React or Next.js, Node.js, PostgreSQL</li>
              <li><span className="text-muted-foreground">Process:</span> code review on pull requests, CI on every push</li>
              <li><span className="text-muted-foreground">Team:</span> senior engineers to learn from</li>
              <li><span className="text-muted-foreground">Product:</span> real users and real feedback</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
