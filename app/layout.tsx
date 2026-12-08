import type { Metadata } from "next";
import { Inter, Newsreader, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components/chrome";
import { getSettings, mediaUrl } from "@/lib/cms";
import { AnalyticsTracker } from "@/components/analytics-tracker";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
});
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
});

export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const image = mediaUrl(settings.primary_og_image);
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://sumankattel.com.np",
    ),
    title: {
      default: settings.default_title || settings.site_name,
      template: `%s | ${settings.site_name}`,
    },
    description: settings.default_description || undefined,
    openGraph: {
      type: "website",
      siteName: settings.site_name,
      images: image ? [{ url: image, alt: settings.primary_og_alt ?? "" }] : [],
    },
    icons: settings.favicon_path
      ? { icon: mediaUrl(settings.favicon_path)! }
      : undefined,
    twitter: { card: "summary_large_image" },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${devanagari.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <script dangerouslySetInnerHTML={{
          __html: 'try{if(localStorage.getItem("suman-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}',
        }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
