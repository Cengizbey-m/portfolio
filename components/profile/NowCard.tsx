import { Activity } from "lucide-react";

// Keep these true and current. Update when one of them stops being the case.
const nowItems = [
  "Running thetripman.com in production and shipping Bloom updates",
  "Rebuilding Formally as a mobile app with Expo and Supabase",
  "Looking for a full-time developer role, GTA or remote",
];

export function NowCard() {
  return (
    <div className="panel overflow-hidden rise-in">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Activity className="h-4 w-4 text-[hsl(var(--steam-green))]" />
        <p className="text-sm font-semibold tracking-[0.08em] uppercase text-foreground">Currently</p>
      </div>
      <ul className="space-y-2.5 p-4">
        {nowItems.map((t) => (
          <li key={t} className="flex gap-2.5 text-sm leading-5 text-muted-foreground">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--steam-green))]" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
