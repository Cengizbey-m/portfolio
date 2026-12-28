import type { Metadata } from "next";
import Link from "next/link";
import { Label } from "@/components/arcade/labels";
import { Trophies } from "@/components/arcade/Trophies";
import { games } from "@/data/games";
import "@/components/arcade/arcade.css";

export const metadata: Metadata = {
  title: "Arcade",
  description: "Six small games for the time between two interviews. No account, no ads, and they work on a phone.",
  alternates: { canonical: "/arcade" },
};

export default function ArcadePage() {
  return (
    <>
      <div className="on-wall">
      <div className="wrap section">
        <h1 className="display h1">Arcade</h1>
        <p className="lead mt-5 text-soft">Six small games for the time between two interviews. They work on a phone too.</p>
        <ul className="carts mt-14">
          {games.map(({ slug, name, short, ink }) => (
            <li key={slug}>
              <Link href={`/arcade/${slug}`} className="cart" style={{ "--cart": ink } as React.CSSProperties}>
                <span className="cart-shell">
                  <span className="cart-label">
                    <Label slug={slug} />
                    <span className="display">{name}</span>
                  </span>
                </span>
                <span className="cart-words">{short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      </div>
      <section className="wrap section">
        <h2 className="display h2">Trophies</h2>
        <Trophies />
      </section>
    </>
  );
}
