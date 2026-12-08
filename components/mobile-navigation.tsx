"use client";

import { useRef, type ReactNode } from "react";
import { Menu } from "lucide-react";

export function MobileNavigation({ label, children }: { label: string; children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  return (
    <details
      className="mobile-menu"
      ref={menu}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !menu.current?.open) return;
        menu.current.open = false;
        toggle.current?.focus();
      }}
      onBlur={(event) => {
        if (menu.current && !event.currentTarget.contains(event.relatedTarget)) {
          menu.current.open = false;
        }
      }}
    >
      <summary className="icon-button" aria-label={label} ref={toggle}>
        <Menu size={20} aria-hidden="true" />
      </summary>
      <nav
        aria-label="Mobile navigation"
        onClick={(event) => {
          if (menu.current && event.target instanceof Element && event.target.closest("a")) {
            menu.current.open = false;
          }
        }}
      >
        {children}
      </nav>
    </details>
  );
}
