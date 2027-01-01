import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "@/components/manual/Cover";
import { Drawer } from "@/components/manual/Drawer";
import { Spread } from "@/components/manual/Spread";
import { Tabs } from "@/components/manual/Tabs";
import { Words } from "@/components/manual/Words";
import { chapters, checked, firstPage, soon } from "@/data/manual";
import { words } from "@/data/words";
import { cardOf } from "@/lib/card";
import { placeOf } from "@/lib/manual";
import "@/components/manual/manual.css";
import "@/components/manual/front.css";

export const metadata: Metadata = {
  title: "The Fine Manual",
  description:
    "What TPM 2.0, Secure Boot and the other switches do that people flip because a game told them to. In plain words, with figures that work.",
  alternates: { canonical: "/manual" },
  ...cardOf("manual", "The cover of The Fine Manual: a finger presses a big round power button."),
};

export default function ManualPage() {
  return (
    <div className="fm">
      <Tabs />
      <div className="wrap">
        <div className="fm-front">
          <Cover title="h1" />
          <div>
            <p className="display h2">You turned it on because a game told you to. This is what it does.</p>
            <p className="lead">
              People open menus now that used to belong to the IT department, because somebody in a video did. This booklet says
              what the switches are for, in plain words and with things to try. Nothing you press in here touches your PC.
            </p>
            <p className="fm-tools">
              <Link href={`/manual/${chapters[0].slug}`} className="btn">
                Start with chapter 1
              </Link>
              <a href="#words" className="btn btn-line">
                Look up a word
              </a>
            </p>
          </div>
        </div>

        <Spread
          page={2}
          read={0.02}
          chapter="Contents"
          words={
            <>
              <h2>Contents</h2>
              <ol className="fm-contents">
                {chapters.map((chapter) => (
                  <li key={chapter.slug}>
                    <Link href={`/manual/${chapter.slug}`}>
                      <b>{chapter.name}</b>
                      <i />
                      <span>
                        <span className="sr-only">, page </span>
                        {firstPage(chapter)}
                      </span>
                    </Link>
                    <p>{chapter.line}</p>
                  </li>
                ))}
              </ol>
              <h3>Still at the printer&rsquo;s</h3>
              <ul className="fm-soon">
                {soon.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <h3>How to use it</h3>
              <p>
                Every figure works, right here in your browser, and nothing you press is sent anywhere. The clerk signs with a
                real key, the paint is mixed by a real hash function, and the practice BIOS has its switches where the board
                makers put theirs.
              </p>
              <p>
                A dotted line under a word means that a slip of paper is stuck behind it. All the slips together are at the back.
              </p>
              <p>
                Every chapter ends with its sources, last checked on {checked}. If something is wrong, or you know a switch that
                belongs in here, <Link href="/contact">tell me</Link>.
              </p>
            </>
          }
          plate={
            <div className="fm-page fm-words">
              <h2>Who made it</h2>
              <p>
                The idea is mine. A game won’t start, so people watch a video, go into the BIOS and switch something on, and
                nobody tells them what it does. I wanted that explained to somebody who has never written a line of code, with
                pictures and things to try.
              </p>
              <p>
                The words, the drawings and the code were made with Claude Code. All of it is{" "}
                <a href="https://github.com/Cengizbey-m/portfolio/tree/main/components/manual">on GitHub</a>, together with the
                tests.
              </p>
              <p>
                Claude also had to read it as a gamer, a designer, a developer and a recruiter, and grade it. It went back into
                the drawer four times, the last time because two steps in chapter 2 stood in the wrong order.
              </p>
              <Drawer />
              <p className="fm-foot">
                <b>
                  <span className="sr-only">Page </span>3
                </b>
                Who made it
              </p>
            </div>
          }
        />

        <section id="words" className="fm-page fm-back" aria-labelledby="words-title">
          <h2 id="words-title">Words</h2>
          <Words words={words.map((word) => ({ ...word, place: placeOf(word.id) }))} />
        </section>
      </div>
    </div>
  );
}
