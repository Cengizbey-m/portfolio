import { ProfileHero } from "@/components/profile/ProfileHero";
import { FeaturedProject } from "@/components/profile/FeaturedProject";
import { ProjectsShowcase } from "@/components/profile/ProjectsShowcase";
import { RecentActivity } from "@/components/profile/RecentActivity";
import { SkillsShowcase } from "@/components/profile/SkillsShowcase";
import { AboutSnapshot } from "@/components/profile/AboutSnapshot";
import { ProfileComments } from "@/components/profile/ProfileComments";
import { HireFacts, ProfileSidebar } from "@/components/profile/ProfileSidebar";

export default function Home() {
  // Laid out like a Steam profile: header, then showcases and recent activity
  // on the left, status, badges and counts on the right. Nothing fades in: the
  // page renders as it is, so a fast scroll never lands on a blank block.
  return (
    <div className="space-y-5">
      <ProfileHero />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-5">
          <FeaturedProject />
          {/* On a phone the hiring facts come right after the best project */}
          <div className="lg:hidden">
            <HireFacts />
          </div>
          <ProjectsShowcase />
          <RecentActivity />
          <SkillsShowcase />
          <AboutSnapshot />
          <ProfileComments />
        </div>

        <aside className="hidden lg:block" aria-label="Profile details">
          <div className="lg:sticky lg:top-20">
            <ProfileSidebar />
          </div>
        </aside>
      </div>
    </div>
  );
}
