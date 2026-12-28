import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/shell/Shell";

export const metadata: Metadata = { title: "This box is empty" };

export default function NotFound() {
  return (
    <Shell>
      <div className="wrap section grid items-center gap-12 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <h1 className="display h1">This box is empty</h1>
          <p className="lead mt-6">
            There is nothing at this address. Maybe there was: the site was rebuilt in December 2026, and a few old pages did
            not come along.
          </p>
          <p className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn">
              To the full boxes
            </Link>
            <Link href="/resume" className="btn btn-line">
              Resume
            </Link>
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- printed by art/print.mjs */}
        <img src="/covers/empty-640.webp" alt="An open box with nothing in it but a moth." width={640} height={960} className="mx-auto w-[min(70vw,20rem)] rotate-3" />
      </div>
    </Shell>
  );
}
