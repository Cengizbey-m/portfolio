"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { isMuted, setMuted, onMuteChange, sfx } from "@/lib/sound";
import { unlock } from "@/lib/achievements";

// Sound is off on the server and during hydration; the stored choice is read after.
const mutedOnServer = () => true;

// Steam's bottom bar, minus the fake "Installing portfolio.exe" download that
// used to animate here. It moved in the corner of every page and made people
// wonder whether something was actually downloading.
export function StatusBar() {
  // The mute flag lives in localStorage; setMuted() fires the event that
  // onMuteChange listens to, which keeps this in sync.
  const muted = React.useSyncExternalStore(onMuteChange, isMuted, mutedOnServer);

  function toggleMute() {
    const next = !muted;
    setMuted(next);
    if (!next) sfx.click();
    unlock("toggle-mute");
  }

  return (
    <div
      data-print-hide
      className="fixed inset-x-0 bottom-0 z-40 h-11 border-t border-border bg-[hsl(var(--steam-topbar))]/95 backdrop-blur supports-[backdrop-filter]:bg-[hsl(var(--steam-topbar))]/80"
    >
      <div className="mx-auto flex h-full max-w-[100rem] items-center gap-3 px-3 text-xs text-[hsl(var(--steam-topbar-muted))]">
        <Link
          href="/contact"
          title="Have a role or a project in mind? Tell me about it."
          className="inline-flex min-h-6 items-center gap-1.5 rounded px-2 py-1 hover:bg-white/5 hover:text-[hsl(var(--steam-topbar-foreground))]"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden />
          <span className="hidden sm:inline">Add a project</span>
          <span className="sm:hidden">Contact</span>
        </Link>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Enable sound effects" : "Mute sound effects"}
            className="inline-flex min-h-6 items-center gap-1.5 rounded px-2 py-1 hover:bg-white/5 hover:text-[hsl(var(--steam-topbar-foreground))]"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" aria-hidden /> : <Volume2 className="h-3.5 w-3.5" aria-hidden />}
            <span className="hidden sm:inline">{muted ? "Sound off" : "Sound on"}</span>
          </button>

          <Link
            href="/contact"
            className={cn(
              "inline-flex items-center gap-1.5 rounded px-2 py-1 text-[hsl(var(--steam-topbar-foreground))]",
              "hover:bg-white/5"
            )}
          >
            <span className="status-dot status-dot--online" aria-hidden />
            <span>Message me</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
