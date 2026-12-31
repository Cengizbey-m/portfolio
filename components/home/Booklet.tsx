import Link from "next/link";
import { Cover } from "@/components/manual/Cover";

/** Every box has a manual in it. This one is for the PC the games run on. */
export function Booklet() {
  return (
    <section className="booklet" aria-labelledby="booklet">
      <div className="wrap section grid items-center gap-x-16 gap-y-12 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-64 md:max-w-none" aria-hidden="true">
          <Cover />
        </div>
        <div>
          <h2 id="booklet" className="display h2">
            Also in the box: the manual
          </h2>
          <p className="lead mt-5">
            Games ask people to switch on TPM 2.0 and leave out what it does. This booklet explains it in plain words, with
            figures that really work: a clerk who signs with a real key, and a BIOS to practise in that can&rsquo;t break
            anything.
          </p>
          <p className="mt-8 flex flex-wrap gap-3">
            <Link href="/manual" className="btn">
              Open the manual
            </Link>
            <Link href="/manual/tpm#practice" className="btn btn-line">
              Go straight to the BIOS
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
