import * as React from "react";
import { cn } from "@/lib/utils";

// Code blocks in the case studies. A Mermaid renderer used to sit here, but no
// case study ever drew a diagram and the library put about a megabyte of
// JavaScript on every project page, so it went in Dec 2026 (git history has it).
export function CodeBlock({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <pre className="overflow-x-auto rounded-sm border border-border bg-black/20 p-4 ring-1 ring-white/5 light:bg-muted light:ring-border">
      <code className={cn("text-xs leading-5", className)}>{children}</code>
    </pre>
  );
}
