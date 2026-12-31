import Link from "next/link";
import { NavLinks } from "./NavLinks";
import { PauseMenu } from "./PauseMenu";
import { SkyButton } from "./SkyButton";

export function TopBar() {
  return (
    <header className="bar">
      <div className="wrap flex h-full items-center justify-between gap-4">
        <Link href="/" className="bar-name display">
          Muhammed Cengiz
        </Link>
        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden min-[56rem]:block">
            <NavLinks />
          </nav>
          <SkyButton />
          <PauseMenu />
        </div>
      </div>
    </header>
  );
}
