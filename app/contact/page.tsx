import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHeading } from "@/components/page-heading";
import { getPageContent, pageMetadata } from "@/lib/cms";
import { contactEmailLink } from "@/lib/contact";

export const generateMetadata = () => pageMetadata("contact");

export default async function Page() {
  const copy = await getPageContent("contact");
  return (
    <section className="wrap py-16">
      <PageHeading content={{ ...copy, description: "For project inquiries, collaborations, or community initiatives." }} />
      <a className="text-link mt-3" href={contactEmailLink()}>
        Open email app <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      <div className="mt-8">
        <ContactForm labels={copy} />
      </div>
    </section>
  );
}
