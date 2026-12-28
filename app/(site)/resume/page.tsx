import type { Metadata } from "next";
import { Paper } from "@/components/resume/Paper";
import { PrintButton } from "@/components/resume/PrintButton";
import { profile } from "@/data/profile";
import { updated } from "@/data/resume";

export const metadata: Metadata = {
  title: "Resume",
  description: "The one-page resume of Muhammed Cengiz, full-stack developer in Toronto. To read here, print, or take along as a PDF.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <>
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-6 pb-10 pt-12 md:pt-16" data-print-hide>
        <div>
          <h1 className="display h1">Resume</h1>
          <p className="lead mt-4 text-soft">One page, from {updated}.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={profile.links.resumePdf} download="Muhammed-Cengiz-Full-Stack-Developer.pdf" className="btn">
            Download the PDF
          </a>
          <PrintButton />
        </div>
      </div>
      <div className="on-wall sm:px-6 sm:py-14">
        <Paper />
      </div>
    </>
  );
}
