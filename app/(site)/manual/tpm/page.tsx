import type { Metadata } from "next";
import { Chapter } from "@/components/manual/Chapter";
import { Claims } from "@/components/manual/tpm/Claims";
import { Clerk } from "@/components/manual/tpm/Clerk";
import { Mainboard } from "@/components/manual/tpm/Mainboard";
import { Paint } from "@/components/manual/tpm/Paint";
import { PracticeRun } from "@/components/manual/tpm/PracticeRun";
import { Question } from "@/components/manual/tpm/Question";
import { Signpost } from "@/components/manual/tpm/Signpost";
import { mix, TINS } from "@/components/manual/tpm/tins";
import { chapterOf } from "@/data/manual";
import { cardOf } from "@/lib/card";
import "@/components/manual/tpm/tpm.css";

const chapter = chapterOf("tpm");

export const metadata: Metadata = {
  title: `${chapter.name}: ${chapter.line}`,
  description: chapter.about,
  alternates: { canonical: "/manual/tpm" },
  ...cardOf("manual-tpm", "A mainboard from above. A hand points at the processor, where a tiny booth stands in one corner."),
};

export default async function TpmPage() {
  const yesterday = await mix(TINS.map(() => false));
  return (
    <Chapter
      slug="tpm"
      opening={<Mainboard />}
      figures={{
        clerk: <Clerk />,
        paint: <Paint yesterday={yesterday} />,
        question: <Question />,
        limits: <Claims />,
        before: <Signpost />,
        practice: <PracticeRun />,
      }}
    />
  );
}
