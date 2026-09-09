import { ContentImage } from "./content-image";
export function PageHeading({ content }: { content: Record<string, string> }) {
  return (
    <>
      <p className="eyebrow">{content.eyebrow}</p>
      <h1 className="mt-2 whitespace-pre-line text-4xl font-semibold">
        {content.title}
      </h1>
      {content.description && (
        <p className="mt-5 max-w-3xl whitespace-pre-line leading-7 text-[#5c6964]">
          {content.description}
        </p>
      )}
      <ContentImage
        path={content.image_path}
        alt={content.image_alt}
        className="mt-8 aspect-[3/2] w-full max-w-4xl object-cover"
      />
    </>
  );
}
