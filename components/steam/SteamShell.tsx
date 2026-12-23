"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { SteamTopNav } from "@/components/steam/SteamTopNav";
import { SteamBackground } from "@/components/steam/SteamBackground";
import { StoreSubNav } from "@/components/steam/StoreSubNav";
import { StatusBar } from "@/components/steam/StatusBar";
import { Footer } from "@/components/Footer";
import { AchievementsProvider } from "@/components/steam/AchievementsProvider";
import { KonamiListener } from "@/components/steam/KonamiListener";
import { ConsoleEgg } from "@/components/steam/ConsoleEgg";

/** Pages that opt out of the centered container and go full-bleed. */
const FULL_BLEED_ROUTES = ["/replay"];

/** Pages rendered with no site chrome at all, because they become a PDF. */
const BARE_ROUTES = ["/resume/print"];

/** Store pages get the blue store bar under the header, as on Steam. */
const STORE_ROUTES = ["/store", "/projects"];

function matches(pathname: string, routes: string[]) {
  return routes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function SteamShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const fullBleed = matches(pathname, FULL_BLEED_ROUTES);
  const showBackground = pathname === "/";
  const storeBar = matches(pathname, STORE_ROUTES);

  // The print view is the source for the generated PDF, so nothing may wrap it.
  if (matches(pathname, BARE_ROUTES)) {
    return <>{children}</>;
  }

  return (
    <AchievementsProvider>
      <div className="relative flex min-h-dvh flex-col">
        {/* Home gets an animated profile background, like a Steam profile. */}
        {showBackground ? <SteamBackground /> : null}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-[2px] focus:bg-[#66c0f4] focus:px-3 focus:py-2 focus:text-[14px] focus:text-[#0e141b]"
        >
          Skip to content
        </a>
        <SteamTopNav />

        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {fullBleed ? (
            <div className="mx-auto w-full max-w-[100rem] px-3 py-6 sm:px-5 lg:py-8">
              {children}
            </div>
          ) : (
            <div className="mx-auto w-full max-w-[80rem] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
              {storeBar ? <StoreSubNav /> : null}
              {children}
            </div>
          )}
        </main>

        <Footer />
        <StatusBar />
        <KonamiListener />
        <ConsoleEgg />
      </div>
    </AchievementsProvider>
  );
}
