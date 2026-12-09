"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

export function SiteNavLink(props: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const current = props.href.startsWith("/") &&
    (pathname === props.href || (props.href !== "/" && pathname.startsWith(`${props.href}/`)));

  return <Link {...props} aria-current={current ? "page" : undefined} />;
}
