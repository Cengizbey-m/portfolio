import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Echo } from "@/components/arcade/Echo";
import { Label } from "@/components/arcade/labels";
import { Match } from "@/components/arcade/Match";
import { Puzzle } from "@/components/arcade/Puzzle";
import { ShipIt } from "@/components/arcade/ShipIt";
import { Snake } from "@/components/arcade/Snake";
import { Trophies } from "@/components/arcade/Trophies";
import { Whack } from "@/components/arcade/Whack";
import { games } from "@/data/games";
import "@/components/arcade/arcade.css";

type Props = { params: Promise<{ game: string }> };

const consoles: Record<string, React.ComponentType> = { snake: Snake, match: Match, whack: Whack, shipit: ShipIt, echo: Echo, puzzle: Puzzle };

export const dynamicParams = false;
export const generateStaticParams = () => games.map(({ slug }) => ({ game: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { game: slug } = await params;
  const game = games.find((g) => g.slug === slug);
  return game ? { title: game.name, description: game.short, alternates: { canonical: `/arcade/${slug}` } } : {};
}

export default async function GamePage({ params }: Props) {
  const { game: slug } = await params;
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();
  const Game = consoles[slug];
  const others = games.filter((g) => g !== game);
  return (
    <div className="wrap grid gap-x-16 gap-y-8 pb-24 pt-8 lg:grid-cols-[minmax(0,46rem)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:pt-10">
      <div className="lg:col-start-2">
        <h1 className="display h2">{game.name}</h1>
        <p className="lead mt-3 text-soft">{game.short}</p>
      </div>
      <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <Game />
      </div>
      <div className="grid content-start gap-9 lg:col-start-2">
        <section>
          <h2 className="display h3">How to play</h2>
          <p className="mt-2">{game.how}</p>
        </section>
        <section>
          <h2 className="display h3">Trophies</h2>
          <Trophies game={slug} />
        </section>
        <section>
          <h2 className="display h3">Other cartridges</h2>
          <ul className="mt-3 grid max-w-md grid-cols-5 gap-2">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={`/arcade/${other.slug}`} aria-label={other.name} title={other.name} className="stamp !h-auto !w-auto overflow-hidden p-1.5" style={{ background: other.ink }}>
                  <Label slug={other.slug} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
