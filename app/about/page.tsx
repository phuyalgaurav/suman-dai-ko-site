import { getSettings, getPageContent, pageMetadata } from "@/lib/cms";
import { PageHeading } from "@/components/page-heading";
export const generateMetadata = () => pageMetadata("about");
export default async function Page() {
  const [settings, c] = await Promise.all([
    getSettings(),
    getPageContent("about"),
  ]);
  return (
    <article className="wrap py-16">
      <PageHeading content={c} />
      <div className="prose mt-8 max-w-3xl">
        {settings.biography && (
          <p className="whitespace-pre-line">{settings.biography}</p>
        )}
        {settings.location && (
          <p className="font-sans text-base text-[#5c6964]">
            {c.location_label} {settings.location}
          </p>
        )}
      </div>
    </article>
  );
}
