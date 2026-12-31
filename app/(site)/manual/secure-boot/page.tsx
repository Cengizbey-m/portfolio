import type { Metadata } from "next";
import { Chapter } from "@/components/manual/Chapter";
import { Coat } from "@/components/manual/secure-boot/Coat";
import { Door } from "@/components/manual/secure-boot/Door";
import { Lights } from "@/components/manual/secure-boot/Lights";
import { Names } from "@/components/manual/secure-boot/Names";
import { PracticeRun } from "@/components/manual/secure-boot/PracticeRun";
import { Queue } from "@/components/manual/secure-boot/Queue";
import { Rain } from "@/components/manual/secure-boot/Rain";
import { chapterOf } from "@/data/manual";
import { cardOf } from "@/lib/card";
import "@/components/manual/secure-boot/secure-boot.css";

const chapter = chapterOf("secure-boot");

export const metadata: Metadata = {
  title: `${chapter.name}: ${chapter.line}`,
  description: chapter.about,
  alternates: { canonical: "/manual/secure-boot" },
  ...cardOf(
    "manual-secure-boot",
    "Two enormous yellow rubber boots in front of a small lit door. Little files with cards queue between them.",
  ),
};

export default function SecureBootPage() {
  return (
    <Chapter
      slug="secure-boot"
      opening={<Rain />}
      figures={{
        first: <Queue />,
        bouncer: <Door />,
        coat: <Coat />,
        names: <Names />,
        before: <Lights />,
        practice: <PracticeRun />,
      }}
    />
  );
}
