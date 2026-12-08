import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHeading } from "@/components/page-heading";
import { getPageContent, pageMetadata } from "@/lib/cms";
import { contactEmailLink } from "@/lib/contact";

export const generateMetadata = () => pageMetadata("contact");

export default async function Page() {
  const copy = await getPageContent("contact");
  return (
    <section className="wrap contact-page py-16">
      <div className="contact-intro">
        <PageHeading content={{ ...copy, description: "Choose a topic and tell me what you’re working on." }} />
        <a className="text-link contact-direct" href={contactEmailLink()}>
          <Mail size={17} aria-hidden="true" /> Email directly <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
      <ContactForm labels={copy} />
    </section>
  );
}
