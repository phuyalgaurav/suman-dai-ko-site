import { ContactForm } from "@/components/contact-form";
import { PageHeading } from "@/components/page-heading";
import { getSettings, getPageContent, pageMetadata } from "@/lib/cms";
export const generateMetadata = () => pageMetadata("contact");
export default async function Page() {
  const [settings, c] = await Promise.all([
    getSettings(),
    getPageContent("contact"),
  ]);
  return (
    <section className="wrap py-16">
      <PageHeading content={c} />
      {settings.public_email && (
        <a
          className="mt-3 inline-block underline"
          href={`mailto:${settings.public_email}`}
        >
          {settings.public_email}
        </a>
      )}
      <div className="mt-10">
        <ContactForm labels={c} />
      </div>
    </section>
  );
}
