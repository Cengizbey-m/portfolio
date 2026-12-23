import Link from "next/link";
import { reviews } from "@/data/reviews";

const AVATAR_COLORS = ["bg-[#4b6e8c]", "bg-[#6e4b8c]", "bg-[#4b8c63]", "bg-[#8c6b4b]", "bg-[#4b7d8c]", "bg-[#8c4b5e]"];

function colorFor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) | 0;
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

/** Steam profile comments: only real quotes, word for word. */
export function ProfileComments() {
  return (
    <section id="comments" className="panel scroll-mt-20" aria-labelledby="comments-heading">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-4 pb-2 pt-4">
        <h2 id="comments-heading" className="profile-heading">
          Comments <span className="font-light text-muted-foreground">{reviews.length}</span>
        </h2>
        <p className="text-[13px] text-muted-foreground sm:ml-auto">
          Word for word, from a signed letter.
        </p>
      </div>

      <ul className="px-2 pb-2">
        {reviews.map((r) => (
          <li key={r.author} className="mb-2 flex gap-3 rounded-[2px] bg-black/20 p-3 light:bg-muted">
            <div className={`grid h-10 w-10 shrink-0 place-items-center text-[15px] text-white ${colorFor(r.author)}`} aria-hidden>
              {r.author.slice(0, 1)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-[15px] text-[hsl(var(--steam-link))]">{r.author}</span>
                {r.verified ? (
                  <span className="text-[12px] text-[#90ba3c] light:text-[hsl(var(--steam-green))]" title="A real quote, word for word, from a signed letter">
                    verified
                  </span>
                ) : null}
                <span className="text-[13px] text-muted-foreground">{r.role}</span>
                <span className="ml-auto text-[12px] text-muted-foreground">{r.postedAgo}</span>
              </div>
              <p className="mt-1 text-[15px] leading-[1.6] text-foreground light:text-foreground/90">{r.body}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-3 border-t border-white/5 px-4 py-3 light:border-border">
        <p className="text-[14px] text-subtle-foreground light:text-muted-foreground">Leave a comment. It comes straight to my inbox.</p>
        <Link href="/contact" className="steam-btn-soft ml-auto h-9 px-4 text-[14px]">
          Post a comment
        </Link>
      </div>
    </section>
  );
}
