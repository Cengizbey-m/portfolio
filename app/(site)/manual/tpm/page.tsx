import type { Metadata } from "next";
import { Chapter } from "@/components/manual/Chapter";
import { Clerk } from "@/components/manual/tpm/Clerk";
import { Paint } from "@/components/manual/tpm/Paint";
import { mix, TINS } from "@/components/manual/tpm/tins";
import { chapterOf } from "@/data/manual";
import "@/components/manual/tpm/tpm.css";

const chapter = chapterOf("tpm");

export const metadata: Metadata = {
  title: `${chapter.name}: ${chapter.line}`,
  description: chapter.about,
  alternates: { canonical: "/manual/tpm" },
};

const empty = <figure className="fm-page fm-plate" data-ink="navy" />;

export default async function TpmPage() {
  const yesterday = await mix(TINS.map(() => false));
  return (
    <Chapter
      slug="tpm"
      opening={empty}
      figures={{
        clerk: <Clerk />,
        paint: <Paint yesterday={yesterday} />,
        question: empty,
        limits: empty,
        before: empty,
        practice: empty,
      }}
    />
  );
}
