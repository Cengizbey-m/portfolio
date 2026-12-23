import { YearInCode } from "@/components/replay/YearInCode";

export const metadata = {
  title: "Year in Code 2026",
  description: "Steam Replay for a developer: 2026 in commits, month by month and project by project, all read from git.",
  alternates: { canonical: "/replay" },
};

export default function ReplayPage() {
  return <YearInCode />;
}
