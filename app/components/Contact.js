import Section from "./Section";
import SectionHeading from "./SectionHeading";
import InquiryForm from "./InquiryForm";
import { site, contact } from "@/lib/content";

const link = "flex min-h-11 items-center text-text";

export default function Contact() {
  return (
    <Section id="contact" className="pb-24">
      <SectionHeading n={contact.n} title={contact.title} />
      <div className="flex flex-wrap gap-12">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-6">
          <p className="font-mono text-[clamp(36px,5vw,60px)] leading-[1.02] font-bold tracking-[-0.04em] text-ink">
            {contact.headline[0]}
            <br />
            {contact.headline[1]}
            <span className="text-accent">?</span>
          </p>
          <p className="max-w-[28em] text-muted-2">{contact.text}</p>
          <div className="flex flex-col gap-1 font-mono text-[15px]">
            <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
            <a href={site.whatsapp} className={link}>{site.whatsappLabel}</a>
            <a href={site.github} className={link}>{site.githubLabel}</a>
          </div>
        </div>
        <InquiryForm />
      </div>
    </Section>
  );
}
