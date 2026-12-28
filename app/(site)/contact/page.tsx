import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Muhammed Cengiz by email, on LinkedIn or right here. Answers come within a day.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { links } = profile;
  return (
    <div className="wrap section grid gap-x-20 gap-y-12 lg:grid-cols-2">
      <div>
        <h1 className="display h1">Your move</h1>
        <p className="lead mt-6">
          I am looking for a full-time software developer role in the Toronto area or remote. Write about a job, a project
          or a bug you found here. I answer within a day.
        </p>
        <ul className="mt-8 border-t border-line">
          <li className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3">
            <a href={`mailto:${links.email}`} className="link font-semibold">
              {links.email}
            </a>
            <CopyEmail small />
          </li>
          <li className="border-b border-line py-4">
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="link font-semibold">
              LinkedIn
            </a>
          </li>
          <li className="border-b border-line py-4">
            <a href={links.github} target="_blank" rel="noreferrer" className="link font-semibold">
              GitHub
            </a>
          </li>
          <li className="border-b border-line py-4">
            <a href={links.resumePdf} target="_blank" className="link font-semibold">
              Resume as a PDF
            </a>
          </li>
        </ul>
      </div>
      <ContactForm />
    </div>
  );
}
