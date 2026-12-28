import { readFile } from "node:fs/promises";
import path from "node:path";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

/** The long read behind a box: content/projects/<slug>.mdx, set by the .prose rules of components/project/project.css. */
export async function Story({ slug }: { slug: string }) {
  const source = await readFile(path.join(process.cwd(), "content", "projects", `${slug}.mdx`), "utf8");
  return (
    <MDXRemote
      source={source}
      options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      components={{
        // Wide tables and code scroll inside their own box, and the box can be reached with the keyboard.
        table: (props: React.ComponentProps<"table">) => (
          <div className="scroller" role="region" aria-label="Table" tabIndex={0}>
            <table {...props} />
          </div>
        ),
        pre: (props: React.ComponentProps<"pre">) => <pre tabIndex={0} {...props} />,
      }}
    />
  );
}
