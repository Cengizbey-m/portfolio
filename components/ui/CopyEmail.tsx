"use client";

import * as React from "react";
import { profile } from "@/data/profile";

/** Many people read this on a computer without a mail program. */
export function CopyEmail({ small = false }: { small?: boolean }) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <button type="button" className={small ? "btn btn-line btn-small" : "btn btn-line"} onClick={() => navigator.clipboard.writeText(profile.links.email).then(() => setCopied(true))}>
      <span aria-live="polite">{copied ? "Copied" : "Copy the address"}</span>
    </button>
  );
}
