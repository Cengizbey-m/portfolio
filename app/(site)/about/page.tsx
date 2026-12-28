import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { certificates, coursework } from "@/data/cv";

export const metadata: Metadata = {
  title: "About",
  description:
    "Muhammed Cengiz, full-stack developer in the Toronto area. Sheridan graduate, capstone ranked first of more than fifty, Canadian permanent resident.",
  alternates: { canonical: "/about" },
};

const facts: [string, string][] = [
  ["Role", "Full-stack developer"],
  ["Base", "Toronto, Ontario"],
  ["Work status", "Canadian permanent resident, no sponsorship needed"],
  ["School", "Sheridan College, Advanced Diploma in Software Development and Network Engineering, finished August 2026"],
  ["Looking for", "A full-time developer role, in the Toronto area or remote"],
];

export default function AboutPage() {
  return (
    <>
      <div className="wrap grid gap-x-16 gap-y-12 pt-12 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:pt-20">
        <div className="pb-4 md:pb-24">
          <h1 className="display h1">About me</h1>
          <div className="mt-8 grid max-w-[62ch] gap-5">
            <p className="lead">
              I am Muhammed, a full-stack developer in Toronto. In August 2026 I finished three years of software and
              networks at Sheridan College, where the project of my capstone team was ranked first of more than fifty.
            </p>
            <p>
              Most of what I know comes from things people use. I built the booking and payments platform of a
              transportation brand with 1.7M followers, and I still run it. A bakery on Spadina has its menu, its hours
              and its orders on a site I made before the doors opened. Bloom is my own planner: I wanted one that keeps
              working when the connection does not.
            </p>
            <p>
              The three newest boxes are smaller and sharper. An AI agent that has to prove its answer, a gaming cafe that
              cannot be booked twice, and a conflict check for law firms. I built them in December 2026 with Claude Code as
              a coding assistant, and it says so on every one of them.
            </p>
            <p>
              What I like best is to own something from the table in the database to the button on the screen. The network
              half of my diploma pays off when something breaks in production and the cause sits below the code.
            </p>
            <p>
              I want to join a team where code review is normal and I can keep getting better. If that is yours,{" "}
              <Link href="/contact" className="link">
                write to me
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-end">
          <Image src="/art/portrait-640.webp" alt="" width={640} height={761} priority className="mx-auto w-3/5 md:w-full" />
        </div>
      </div>
      <div className="on-wall">
        <div className="wrap section grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <section>
            <h2 className="display h3">On one card</h2>
            <dl className="mt-3 border-t border-line">
              {facts.map(([name, value]) => (
                <div key={name} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-line py-2.5">
                  <dt className="text-soft">{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="display h3">Courses that stuck</h2>
            <ul className="mt-3 border-t border-line">
              {coursework.map((course) => (
                <li key={course} className="border-b border-line py-2.5">
                  {course}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="display h3">Certificates</h2>
            <ul className="mt-3 border-t border-line">
              {certificates.map(({ name, year }) => (
                <li key={name} className="flex justify-between gap-4 border-b border-line py-2.5">
                  {name} <span className="text-soft">{year}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              Where I used what is on the{" "}
              <Link href="/#skills" className="link">
                skills list
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
