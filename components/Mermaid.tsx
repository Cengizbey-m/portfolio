"use client";

import * as React from "react";
import mermaid from "mermaid";

let configured = false;

/** The last render result, tagged with the chart it belongs to. */
type Rendered = { chart: string; svg: string | null; error: string | null };

export function Mermaid({ chart }: { chart: string }) {
  const id = React.useId();
  const [rendered, setRendered] = React.useState<Rendered | null>(null);

  React.useEffect(() => {
    if (!configured) {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "strict",
        theme: "neutral",
      });
      configured = true;
    }
  }, []);

  React.useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        const out = await mermaid.render(`m-${id.replace(/:/g, "")}`, chart);
        if (!cancelled) setRendered({ chart, svg: out.svg, error: null });
      } catch (e) {
        if (!cancelled) {
          setRendered({
            chart,
            svg: null,
            error: e instanceof Error ? e.message : "Mermaid render failed",
          });
        }
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  // A result for an older chart counts as nothing yet, so a new chart shows the
  // loading state again without resetting state inside the effect.
  const current = rendered?.chart === chart ? rendered : null;
  const svg = current?.svg ?? null;
  const error = current?.error ?? null;

  if (error) {
    return (
      <div className="rounded-lg border border-border bg-card p-4 text-sm">
        <p className="font-medium">Mermaid diagram error</p>
        <p className="mt-1 text-muted-foreground">{error}</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card p-4">
      {svg ? (
        <div
          className="[&>svg]:h-auto [&>svg]:w-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <p className="text-sm text-muted-foreground">Rendering diagram…</p>
      )}
    </div>
  );
}


