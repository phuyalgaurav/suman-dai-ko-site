import Link from "next/link";
import { Mail } from "lucide-react";
import Image from "next/image";
import {
  getNavigation,
  getSettings,
  getSocialLinks,
  getPageContent,
  mediaUrl,
} from "@/lib/cms";

export async function Header() {
  const [links, settings, copy] = await Promise.all([
    getNavigation(),
    getSettings(),
    getPageContent("chrome"),
  ]);
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link
          href="/"
          className="brand"
          aria-label={`${settings.site_name}, home`}
        >
          <span className="brand-mark" aria-hidden="true">
            {copy.logo_path ? (
              <Image
                src={mediaUrl(copy.logo_path)!}
                alt={copy.logo_alt ?? ""}
                width={48}
                height={48}
              />
            ) : (
              copy.brand_mark
            )}
          </span>
          <span className="brand-name">
            {settings.site_name}
            <span>{settings.name_nepali}</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="main-nav">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <details className="mobile-menu">
          <summary>{copy.menu_label}</summary>
          <nav aria-label="Mobile navigation">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

export async function Footer() {
  const [settings, socials, copy] = await Promise.all([
    getSettings(),
    getSocialLinks(),
    getPageContent("chrome"),
  ]);
  const socialItems = socials;
  const links = socialItems.filter(
    (item, index, items) =>
      items.findIndex(
        (other) => other.url === item.url && other.label === item.label,
      ) === index,
  );
  const email = settings.public_email;
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-nepali" lang="ne">
            {copy.footer_nepali}
          </p>
          <p className="footer-kicker">{copy.footer_kicker}</p>
          <p>{settings.footer_text}</p>
        </div>
        <div className="footer-links">
          {links.map((item) => (
            <a
              key={`${item.label}-${item.url}`}
              href={item.url}
              target="_blank"
              rel="noreferrer"
            >
              {item.label}
            </a>
          ))}
          {email && (
            <a href={`mailto:${email}`} aria-label={copy.email_label}>
              <Mail size={18} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
