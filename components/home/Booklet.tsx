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
            Games ask people to switch on TPM 2.0 and Secure Boot and leave out what they do. This booklet explains it to people
            who have never written a line of code.
          </p>
          <p className="mt-4 max-w-2xl">
            Every figure in it is a small working program. The stamps are real signatures from your browser, the paint is a real
            hash function, and the practice BIOS has its switches where four board makers put theirs. A test finds the way to each
            of them.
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
