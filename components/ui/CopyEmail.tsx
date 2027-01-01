"use client";

import * as React from "react";
import { profile } from "@/data/profile";

/** Many people read this on a computer without a mail program. */
export function CopyEmail({ small = false }: { small?: boolean }) {
  const [says, setSays] = React.useState("Copy the address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setSays("Copied");
      setTimeout(setSays, 2500, "Copy the address");
    } catch {
      // The browser inside an app may refuse. Then at least the address is there to read.
      setSays(profile.links.email);
    }
  }

  return (
    <button type="button" className={small ? "btn btn-line btn-small" : "btn btn-line"} onClick={copy}>
      <span aria-live="polite">{says}</span>
    </button>
  );
}
