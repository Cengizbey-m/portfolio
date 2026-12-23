import type React from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { Pre } from "@/components/mdx/Pre";

const mdxComponents = {
  pre: Pre,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="mt-9 scroll-mt-24 text-[19px] font-normal leading-snug text-white light:text-foreground"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="mt-7 scroll-mt-24 text-[16px] font-semibold text-white light:text-foreground"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mt-3 text-[15px] leading-[1.7] text-[#acb2b8] light:text-muted-foreground" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-[1.65] text-[#acb2b8] marker:text-[#66c0f4] light:text-muted-foreground" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] leading-[1.65] text-[#acb2b8] marker:text-[#66c0f4] light:text-muted-foreground" {...props} />
  ),
  blockquote: (props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="mt-4 border-l-2 border-[#3b6e8c] pl-4 text-[16px] italic leading-[1.6] text-[#c6d4df] light:text-foreground [&>p]:mt-0" {...props} />
  ),
  // remark-gfm tables (the TheTripMan numbers). Wrapped so a wide table scrolls
  // inside its box on a phone instead of widening the page.
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th
      className="border-b border-border px-3 py-2 text-left text-[13px] font-semibold text-white light:text-foreground"
      {...props}
    />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="border-b border-border/60 px-3 py-2 text-[14px] text-[#acb2b8] light:text-muted-foreground" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code className="rounded-[2px] bg-black/25 px-1 py-px font-mono text-[0.9em] text-foreground light:bg-muted" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className="text-[hsl(var(--steam-link))] underline underline-offset-4 hover:opacity-90"
      {...props}
    />
  ),
};

export async function renderMdx(source: string) {
  return (
    <MDXRemote
      source={source}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
        },
      }}
      components={mdxComponents}
    />
  );
}


