import type { ReactNode } from "react";
import Image from "next/image";
import { PhotoCarousel, type GalleryPhoto } from "./photo-carousel";
type Node = {
  type?: string;
  text?: string;
  attrs?: Record<string, unknown>;
  marks?: Array<{ type?: string; attrs?: Record<string, unknown> }>;
  content?: Node[];
};

function safeHref(value: unknown) {
  if (typeof value !== "string") return null;
  if (value.startsWith("/") || value.startsWith("#")) return value;
  try {
    const url = new URL(value);
    return ["http:", "https:", "mailto:"].includes(url.protocol)
      ? value
      : null;
  } catch {
    return null;
  }
}

function imageSource(value: unknown) {
  if (typeof value !== "string" || !value) return null;
  if (value.startsWith("/")) return value;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!/^https?:\/\//.test(value)) {
    return supabaseUrl
      ? `${supabaseUrl}/storage/v1/object/public/media/${value}`
      : null;
  }
  try {
    return supabaseUrl && new URL(value).origin === new URL(supabaseUrl).origin
      ? value
      : null;
  } catch {
    return null;
  }
}
function children(node: Node, key: string): ReactNode {
  return node.content?.map((child, index) => (
    <Render node={child} key={`${key}-${index}`} id={`${key}-${index}`} />
  ));
}

function galleryPhoto(node: Node): GalleryPhoto | null {
  if (node.type !== "image") return null;
  const src = imageSource(node.attrs?.src);
  const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
  const caption = typeof node.attrs?.caption === "string" ? node.attrs.caption : undefined;
  return src && alt.trim() ? { src, alt, caption } : null;
}

function articleBlocks(blocks: Node[], id: string) {
  const rendered: ReactNode[] = [];
  let photos: GalleryPhoto[] = [];

  function addPhotos(key: string) {
    if (photos.length > 1) {
      rendered.push(<PhotoCarousel key={key} label="Article photos" photos={photos} />);
    } else if (photos.length === 1) {
      const [{ src, alt, caption }] = photos;
      rendered.push(
        <figure key={key}>
          <Image src={src} alt={alt} width={1200} height={800} />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>,
      );
    }
    photos = [];
  }

  blocks.forEach((block, index) => {
    const photo = galleryPhoto(block);
    if (photo) {
      photos.push(photo);
      return;
    }
    addPhotos(`${id}-photos-${index}`);
    rendered.push(<Render node={block} key={`${id}-${index}`} id={`${id}-${index}`} />);
  });
  addPhotos(`${id}-photos-end`);
  return rendered;
}

function Render({ node, id }: { node: Node; id: string }): ReactNode {
  if (node.type === "doc") return <>{articleBlocks(node.content ?? [], id)}</>;
  if (node.type === "text") {
    let out: ReactNode = node.text ?? "";
    for (const mark of node.marks ?? []) {
      if (mark.type === "bold") out = <strong>{out}</strong>;
      if (mark.type === "italic") out = <em>{out}</em>;
      if (mark.type === "code") out = <code>{out}</code>;
      if (mark.type === "link") {
        const href = safeHref(mark.attrs?.href);
        if (href)
          out = (
            <a href={href} rel="noreferrer">
              {out}
            </a>
          );
      }
    }
    return out;
  }
  const body = children(node, id);
  if (node.type === "paragraph") return <p>{body}</p>;
  if (node.type === "heading") {
    const level = node.attrs?.level;
    if (level === 2) return <h2>{body}</h2>;
    if (level === 3) return <h3>{body}</h3>;
    return <h4>{body}</h4>;
  }
  if (node.type === "bulletList") return <ul>{body}</ul>;
  if (node.type === "orderedList") return <ol>{body}</ol>;
  if (node.type === "listItem") return <li>{body}</li>;
  if (node.type === "blockquote") return <blockquote>{body}</blockquote>;
  if (node.type === "horizontalRule") return <hr />;
  if (node.type === "codeBlock")
    return (
      <pre>
        <code>{body}</code>
      </pre>
    );
  if (node.type === "hardBreak") return <br />;
  if (node.type === "image") {
    const photo = galleryPhoto(node);
    return photo ? (
      <Image src={photo.src} alt={photo.alt} width={1200} height={800} />
    ) : null;
  }
  return null;
}

export function richTextWords(value: unknown) {
  function collect(node: Node): string[] {
    return [node.text ?? "", ...(node.content ?? []).flatMap(collect)];
  }
  return collect((value ?? {}) as Node)
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
export function RichText({ value }: { value: unknown }) {
  return (
    <div className="prose article">
      <Render
        node={(value ?? { type: "doc", content: [] }) as Node}
        id="root"
      />
    </div>
  );
}
