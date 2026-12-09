import { PageHeading } from "@/components/page-heading";
import { WorkIndex } from "@/components/work-index";
import { getProjects, getPageContent, pageMetadata } from "@/lib/cms";
export const generateMetadata = () => pageMetadata("projects");
export default async function Page() {
  const [items, c] = await Promise.all([
    getProjects(),
    getPageContent("projects"),
  ]);
  return (
    <section className="wrap page-shell">
      <PageHeading content={c} />
      {items.length ? (
        <div className="mt-8"><WorkIndex entries={items} /></div>
      ) : (
        <p className="mt-8">{c.empty_text}</p>
      )}
    </section>
  );
}
