import Image from "next/image";
import { mediaUrl } from "@/lib/cms";
export function ContentImage({
  path,
  alt,
  className = "mb-5 aspect-[3/2] w-full object-cover",
  priority = false,
  sizes = "(max-width: 760px) 92vw, 560px",
}: {
  path?: string | null;
  alt?: string | null;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const source = mediaUrl(path);
  return source ? (
    <Image
      src={source}
      alt={alt ?? ""}
      width={1200}
      height={800}
      className={className}
      preload={priority}
      sizes={sizes}
    />
  ) : null;
}
