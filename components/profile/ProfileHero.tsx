"use client";

import * as React from "react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { badges, featuredBadgeId, totalXp } from "@/data/badges";
import { levelFromXp } from "@/lib/level";
import { LevelRing } from "@/components/steam/LevelRing";
import { BadgeIcon } from "@/components/steam/BadgeIcon";
import { unlock } from "@/lib/achievements";
import { fireConfetti } from "@/lib/confetti";
import { sfx } from "@/lib/sound";

const { level } = levelFromXp(totalXp);
const featured = badges.find((b) => b.id === featuredBadgeId)!;

/**
 * A Steam profile header: framed avatar, name, where he is and whether he can
 * work here, the summary, and on the right the level with a featured badge.
 * The level is computed from the badges, so clicking it explains itself.
 */
export function ProfileHero() {
  const [avatarSrc, setAvatarSrc] = React.useState<string>(profile.avatarUrl);
  const clicks = React.useRef(0);
  const last = React.useRef(0);

  function handleAvatarClick() {
    sfx.click();
    const now = Date.now();
    if (now - last.current > 1500) clicks.current = 0;
    last.current = now;
    clicks.current += 1;
    if (clicks.current >= 8) {
      clicks.current = 0;
      fireConfetti(140);
      unlock("avatar-spam");
    }
  }

  return (
    <section className="profile-band p-4 sm:p-6" aria-labelledby="profile-name">
      <div className="flex flex-col gap-5 md:flex-row md:items-start">
        <div className="flex items-start gap-4 md:contents">
          {/* Green frame: Steam's colour for a player who is in a game */}
          <button
            type="button"
            onClick={handleAvatarClick}
            aria-label="Avatar"
            className="group relative h-24 w-24 shrink-0 rounded-[2px] bg-gradient-to-b from-[#8fb93b] to-[#4c6b22] p-[3px] shadow-[0_0_14px_rgba(143,185,59,0.25)] sm:h-32 sm:w-32 md:h-[166px] md:w-[166px] light:from-[hsl(var(--steam-green))] light:to-[hsl(var(--steam-green))]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarSrc}
              alt="Muhammed Cengiz"
              width={166}
              height={166}
              className="h-full w-full object-cover"
              onError={() => setAvatarSrc("/steam/avatar.svg")}
            />
          </button>

          <Link href="/badges" className="ml-auto md:hidden" aria-label={`Level ${level}, see how it is calculated`}>
            <LevelRing level={level} size={34} />
          </Link>
        </div>

        <div className="min-w-0 flex-1">
          <h1 id="profile-name" className="text-[26px] font-normal leading-tight text-white light:text-foreground sm:text-[30px]">
            {profile.realName}
          </h1>
          <p className="mt-1 text-[14px] text-[#acb2b8] light:text-muted-foreground">
            {profile.location} <span aria-hidden className="px-1 text-[#5f6b76]">|</span> Canadian permanent resident
          </p>
          <p className="mt-3 text-[16px] text-[#66c0f4] light:text-[hsl(var(--steam-link))]">{profile.role}</p>
          <p className="mt-0.5 text-[14px] text-[#90ba3c] light:text-[hsl(var(--steam-green))]">
            {profile.status.label}, {profile.status.sublabel}
          </p>

          <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.6] text-[#c6d4df] light:text-foreground/80">
            {profile.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={profile.links.resume} className="steam-btn-green h-10 px-5 text-[15px]">
              Resume
            </Link>
            <Link href="/contact" className="steam-btn-soft h-10 px-4 text-[15px]">
              Contact
            </Link>
            <a className="steam-btn-soft h-10 px-4 text-[15px]" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="steam-btn-soft h-10 px-4 text-[15px]" href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        {/* Right column: level and the featured badge, as on a Steam profile */}
        <div className="hidden shrink-0 md:block md:w-[220px]">
          <Link href="/badges" className="group block" aria-label={`Level ${level}, see how it is calculated`}>
            <LevelRing level={level} size={38} />
          </Link>
          <Link
            href="/badges"
            className="mt-4 flex items-center gap-3 rounded-[2px] bg-black/25 p-2.5 transition-colors hover:bg-black/40 light:bg-muted"
          >
            <BadgeIcon badge={featured} size={48} title={false} />
            <span className="min-w-0">
              <span className="block text-[14px] leading-tight text-white light:text-foreground">{featured.name}</span>
              <span className="mt-0.5 block text-[12px] text-[#8f98a0]">{featured.xp} XP</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
