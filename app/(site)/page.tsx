import type { Metadata } from "next";
import { Booklet } from "@/components/home/Booklet";
import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Quote } from "@/components/home/Quote";
import { Skills } from "@/components/home/Skills";
import { Back } from "@/components/shelf/Back";
import { Shelf } from "@/components/shelf/Shelf";
import { TitleScreen } from "@/components/title/TitleScreen";
import { projects } from "@/data/projects";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <TitleScreen />
      <section className="on-wall" aria-labelledby="projects">
        <div className="wrap pt-14 text-center md:pt-20">
          <h2 id="projects" className="display h2">
            Projects
          </h2>
          <p className="lead mx-auto mt-3 text-soft">Ten boxes. Take one down and read the back.</p>
        </div>
        <Shelf
          boxes={projects.map(({ slug, name, subtitle, no, colours }) => ({ slug, name, subtitle, no, colours }))}
          backs={projects.map((p) => (
            <Back key={p.slug} project={p} />
          ))}
        />
      </section>
      <Booklet />
      <Experience />
      <Skills />
      <Quote />
      <Contact />
    </>
  );
}
