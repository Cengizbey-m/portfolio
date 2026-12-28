import Link from "next/link";
import { experience } from "@/data/cv";

export function Experience() {
  return (
    <section className="wrap section" aria-labelledby="experience">
      <h2 id="experience" className="display h2">
        Experience
      </h2>
      <ol className="mt-8 border-t-2 border-text">
        {experience.map((post) => (
          <li key={post.where} className="grid gap-x-10 gap-y-3 border-b-2 border-text py-7 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1.1fr)]">
            <p className="font-semibold">
              {post.when}
              <span className="block font-normal text-soft">{post.place}</span>
            </p>
            <div>
              <h3 className="display text-[clamp(1.625rem,2.6vw,2.25rem)]">{post.where}</h3>
              <p className="mt-2 font-semibold">{post.as}</p>
            </div>
            <p className="max-w-[46ch]">
              {post.what}{" "}
              <Link href={`/projects/${post.slug}`} className="link whitespace-nowrap">
                {post.slug === "capstone-ai-finance" ? "See the capstone" : "See the work"}
              </Link>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
