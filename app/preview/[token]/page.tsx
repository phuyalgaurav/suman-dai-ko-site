import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { Eye } from "lucide-react";
import { z } from "zod";
import { RichText, richTextWords } from "@/components/rich-text";
import { mediaUrl } from "@/lib/cms";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Private content preview",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

const richTextSchema = z.record(z.string(), z.unknown());
const commonSchema = z.object({
  title: z.string().trim().min(1).max(200),
  slug: z.string().optional().default("preview"),
  excerpt: z.string().trim().max(800).optional().default(""),
  content_json: richTextSchema.optional().default({}),
  cover_image_path: z.string().nullable().optional(),
  cover_alt: z.string().nullable().optional(),
});

const blogSchema = commonSchema.extend({
  published_at: z.string().optional(),
});

const projectSchema = commonSchema.extend({
  subtitle: z.string().nullable().optional(),
  category: z.string().nullable().optional(),
  period_label: z.string().nullable().optional(),
  project_media: z
    .array(
      z.object({
        media_path: z.string(),
        alt_text: z.string().optional().default(""),
        caption: z.string().nullable().optional(),
        sort_order: z.number().optional().default(0),
      }),
    )
    .optional()
    .default([]),
});

type PreviewRecord = {
  kind: "blog" | "project";
  payload: unknown;
  expires_at: string;
};

async function getPreview(token: string) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await supabase.rpc("get_content_preview", {
    preview_token: token,
  });
  if (error || !Array.isArray(data) || !data[0]) return null;
  const row = data[0] as PreviewRecord;
  const parsed = row.kind === "blog"
    ? blogSchema.safeParse(row.payload)
    : projectSchema.safeParse(row.payload);
  return parsed.success ? { kind: row.kind, item: parsed.data, expiresAt: row.expires_at } : null;
}

function PreviewNotice({ expiresAt }: { expiresAt: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border border-[#d33063] bg-white px-4 py-3 text-sm">
      <span className="flex items-center gap-2 font-semibold">
        <Eye size={17} aria-hidden="true" /> Private preview — not published
      </span>
      <span className="text-[#53616f]">
        Link expires {new Date(expiresAt).toLocaleString("en-NP", { dateStyle: "medium", timeStyle: "short" })}
      </span>
    </div>
  );
}

export default async function ContentPreview({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  if (!z.string().uuid().safeParse(token).success) notFound();
  const preview = await getPreview(token);
  if (!preview) notFound();

  const { item } = preview;
  const cover = mediaUrl(item.cover_image_path);

  if (preview.kind === "blog") {
    const post = blogSchema.parse(item);
    const words = richTextWords(post.content_json);
    const minutes = Math.max(1, Math.ceil(words / 220));
    return (
      <article className="wrap py-12 sm:py-16">
        <PreviewNotice expiresAt={preview.expiresAt} />
        <p className="eyebrow">Writing preview</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold sm:text-5xl">{post.title}</h1>
        <div className="mt-4 flex gap-3 text-sm text-[#53616f]">
          <span>{post.published_at ? new Date(post.published_at).toLocaleDateString("en-NP", { dateStyle: "long" }) : "Publication date not set"}</span>
          <span>{minutes} min read</span>
        </div>
        {post.excerpt && <p className="mt-6 max-w-3xl text-xl text-[#53616f]">{post.excerpt}</p>}
        {cover && (
          <Image className="mt-10 aspect-[3/2] w-full max-w-4xl object-cover" src={cover} alt={post.cover_alt?.trim() || `${post.title} cover`} width={1200} height={800} priority />
        )}
        <div className="mt-10 max-w-3xl"><RichText value={post.content_json} /></div>
      </article>
    );
  }

  const project = projectSchema.parse(item);
  return (
    <article className="wrap py-12 sm:py-16">
      <PreviewNotice expiresAt={preview.expiresAt} />
      <p className="eyebrow">{project.category || "Project preview"}</p>
      <h1 className="mt-3 max-w-4xl text-4xl font-semibold sm:text-5xl">{project.title}</h1>
      {project.subtitle && <p className="mt-4 max-w-3xl text-xl text-[#53616f]">{project.subtitle}</p>}
      {project.period_label && <p className="mt-3 text-sm text-[#53616f]">{project.period_label}</p>}
      {cover && (
        <Image className="mt-10 aspect-[3/2] w-full max-w-4xl object-cover" src={cover} alt={project.cover_alt?.trim() || `${project.title} cover`} width={1200} height={800} priority />
      )}
      {project.excerpt && <p className="prose mt-10 max-w-3xl">{project.excerpt}</p>}
      <div className="mt-8 max-w-3xl"><RichText value={project.content_json} /></div>
      {project.project_media.length > 0 && (
        <section className="mt-14" aria-labelledby="preview-project-gallery">
          <h2 id="preview-project-gallery" className="text-2xl font-semibold">Project gallery</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {[...project.project_media].sort((a, b) => a.sort_order - b.sort_order).map((entry, index) => {
              const source = mediaUrl(entry.media_path);
              return source ? (
                <figure key={`${entry.media_path}-${index}`}>
                  <Image src={source} alt={entry.alt_text.trim() || `${project.title} gallery image ${index + 1}`} width={800} height={600} />
                  {entry.caption && <figcaption className="mt-2 text-sm text-[#53616f]">{entry.caption}</figcaption>}
                </figure>
              ) : null;
            })}
          </div>
        </section>
      )}
    </article>
  );
}
