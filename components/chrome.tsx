import Link from "next/link";
import { getNavigation, getSettings, getSocialLinks } from "@/lib/cms";

const secondaryPages = new Set(["/leadership", "/media", "/blog"]);

export async function Header() {
  const [links, settings] = await Promise.all([getNavigation(), getSettings()]);
  const mainLinks = links.filter((link) => !secondaryPages.has(link.href));
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${settings.site_name}, home`}>
          <span className="brand-mark" aria-hidden="true">SK</span>
          <span className="brand-name">{settings.site_name}</span>
        </Link>
        <nav aria-label="Main navigation" className="main-nav">
          {mainLinks.map((item) => (
            <Link
              className={item.href === "/contact" ? "nav-contact" : undefined}
              key={item.href}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
            >
              {item.href === "/experience" ? "Timeline" : item.label}
            </Link>
          ))}
        </nav>
        <details className="mobile-menu">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            {mainLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
              >
                {item.href === "/experience" ? "Timeline" : item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

export async function Footer() {
  const [settings, socials, links] = await Promise.all([
    getSettings(),
    getSocialLinks(),
    getNavigation(),
  ]);
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{settings.site_name}</p>
          <p className="footer-nepali" lang="ne">{settings.name_nepali}</p>
        </div>
        <nav className="footer-links" aria-label="More pages and social profiles">
          {links.filter((item) => secondaryPages.has(item.href)).map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
          {socials.map((item) => (
            <a key={item.url} href={item.url} target="_blank" rel="noreferrer">{item.label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
