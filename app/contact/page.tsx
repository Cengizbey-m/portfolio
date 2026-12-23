import { Mail, FileText } from "lucide-react";
import { Github, Linkedin } from "@/components/icons/brand";
import { ContactForm } from "@/components/contact/ContactForm";
import { profile } from "@/data/profile";

export const metadata = {
  title: "Contact",
  description: "Get in touch by email, LinkedIn, or the form below. I reply within a day.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header>
        <h1 className="text-[26px] font-normal leading-tight text-white light:text-foreground sm:text-[30px]">Contact</h1>
        <p className="mt-2 text-[15px] text-subtle-foreground light:text-muted-foreground">
          Open to full-time developer roles. Email is fastest; I usually reply within a day.
        </p>
      </header>

      <div className="grid gap-2 sm:grid-cols-2">
        <a href={`mailto:${profile.links.email}`} className="link-pill h-11 justify-start">
          <Mail className="h-4 w-4 text-[hsl(var(--steam-link))]" /> {profile.links.email}
        </a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="link-pill h-11 justify-start">
          <Linkedin className="h-4 w-4 text-[hsl(var(--steam-link))]" /> LinkedIn
        </a>
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="link-pill h-11 justify-start">
          <Github className="h-4 w-4 text-[hsl(var(--steam-link))]" /> GitHub
        </a>
        <a href={profile.links.resumePdf} target="_blank" rel="noreferrer" className="link-pill h-11 justify-start">
          <FileText className="h-4 w-4 text-[hsl(var(--steam-link))]" /> Resume (PDF)
        </a>
      </div>

      <ContactForm />
    </div>
  );
}
