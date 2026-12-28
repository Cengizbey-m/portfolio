import { Foot } from "./Foot";
import { Secrets } from "./Secrets";
import { TopBar } from "./TopBar";

/** Everything around a page. Only the print view of the resume does without it. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="skip btn">
        Skip to content
      </a>
      <TopBar />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Foot />
      <Secrets />
    </div>
  );
}
