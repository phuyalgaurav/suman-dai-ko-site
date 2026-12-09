import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "./theme-toggle";
import { MobileNavigation } from "./mobile-navigation";
import { SiteNavLink } from "./site-nav-link";
import { ArrowUpRight, Mail } from "lucide-react";
import { getNavigation, getPageContent, getSettings, getSocialLinks, mediaUrl } from "@/lib/cms";

export async function Header() {
  const [links, settings, chrome] = await Promise.all([
    getNavigation(), getSettings(), getPageContent("chrome"),
  ]);
  const logo = mediaUrl(chrome.logo_path);
  const contact = links.find((item) => item.href === "/contact");
  const renderNavLink = (item: (typeof links)[number]) => (
    <SiteNavLink
      className={item.href === "/contact" ? "nav-contact" : undefined}
      key={item.href}
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
    >
      {item.href === "/experience" ? "Timeline" : item.label}
      {item.external && <ArrowUpRight size={15} aria-hidden="true" />}
    </SiteNavLink>
  );
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${settings.site_name}, home`}>
          <span className="brand-mark" aria-hidden="true">
            {logo ? <Image src={logo} alt="" width={38} height={38} /> : chrome.brand_mark || "SK"}
          </span>
          <span className="brand-name">{settings.site_name}</span>
        </Link>
        <nav aria-label="Main navigation" className="main-nav">
          {links.map(renderNavLink)}
        </nav>
        <div className="mobile-header-actions">
          {contact && (
            <SiteNavLink className="button primary mobile-contact" href={contact.href} aria-label={contact.label}>
              <Mail size={19} aria-hidden="true" />
            </SiteNavLink>
          )}
          <MobileNavigation label={chrome.menu_label || "Menu"}>
            {links.filter((item) => item.href !== contact?.href).map(renderNavLink)}
          </MobileNavigation>
        </div>
        <ThemeToggle />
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
        <nav className="footer-links" aria-label="Footer navigation">
          {links.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <nav className="footer-links" aria-label="Footer social profiles">
          {socials.map((item) => (
            <a key={item.url} href={item.url} target="_blank" rel="noreferrer">{item.label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
