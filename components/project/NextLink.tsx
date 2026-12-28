"use client";

import Link from "next/link";
import * as React from "react";
import { Cover, Moving } from "./Cover";

/** The next box waits at the end of the page. Its cover moves only when it was picked, and not when somebody arrives here. */
export function NextLink({ slug, children }: { slug: string; children: React.ReactNode }) {
  const [picked, setPicked] = React.useState(false);
  return (
    <Link href={`/projects/${slug}`} className="next-box-link" onClick={() => setPicked(true)}>
      <Moving slug={picked ? slug : undefined}>
        <Cover slug={slug} sizes="180px" />
      </Moving>
      <span>{children}</span>
    </Link>
  );
}
