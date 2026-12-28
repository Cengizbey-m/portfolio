import { CopyEmail } from "@/components/ui/CopyEmail";
import { profile } from "@/data/profile";

export function Contact() {
  const { links } = profile;
  return (
    <section className="wrap section" aria-labelledby="contact">
      <h2 id="contact" className="display h1">
        Your move
      </h2>
      <p className="lead mt-6">
        I am looking for a full-time software developer role in the Toronto area or remote, on a team where code review is
        normal. I answer within a day.
      </p>
      <p className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${links.email}`} className="btn">
          Write me an email
        </a>
        <CopyEmail />
        <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn btn-line">
          LinkedIn
        </a>
        <a href={links.resumePdf} target="_blank" className="btn btn-line">
          Resume as a PDF
        </a>
      </p>
    </section>
  );
}
