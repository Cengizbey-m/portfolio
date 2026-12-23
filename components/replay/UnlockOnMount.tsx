"use client";

import * as React from "react";
import { unlock } from "@/lib/achievements";

/** Records an achievement, without a toast, once the page that holds it is open. */
export function UnlockOnMount({ id }: { id: Parameters<typeof unlock>[0] }) {
  React.useEffect(() => {
    unlock(id, { silent: true });
  }, [id]);
  return null;
}
