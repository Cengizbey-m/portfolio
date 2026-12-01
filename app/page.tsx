import { ProfileHero } from "@/components/profile/ProfileHero";
import { RecruiterCard } from "@/components/profile/RecruiterCard";
import { FeaturedProject } from "@/components/profile/FeaturedProject";
import { ProjectsShowcase } from "@/components/profile/ProjectsShowcase";
import { SkillsShowcase } from "@/components/profile/SkillsShowcase";
import { AboutSnapshot } from "@/components/profile/AboutSnapshot";
import { ProfileComments } from "@/components/profile/ProfileComments";
import { NowCard } from "@/components/profile/NowCard";
import { StackCard } from "@/components/profile/StackCard";

export default function Home() {
  // The home page is a single scroll: hero first, then the work, then the
  // "hire me" details in the sidebar. The blocks used to fade in on scroll
  // (components/Reveal). That left the page blank for a moment whenever
  // someone scrolled fast or jumped down it, and a fade on every block is a
  // template habit, so the content now simply renders.
  return (
    <div className="space-y-6">
      {/* The hero carries the three headline facts in its stats row. A second
          full-width strip repeating them read as padding, so it is gone. */}
      <ProfileHero />

      {/* Mobile-only recruiter summary, right under the hero */}
      <div className="lg:hidden">
        <RecruiterCard />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-6">
          <FeaturedProject />
          <ProjectsShowcase />
          <SkillsShowcase />
          <AboutSnapshot />
          <ProfileComments />
        </div>

        <aside className="hidden lg:block">
          <div className="space-y-6 lg:sticky lg:top-20">
            <RecruiterCard />
            <NowCard />
            <StackCard />
          </div>
        </aside>
      </div>
    </div>
  );
}
