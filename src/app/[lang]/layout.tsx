import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { IBM_Plex_Sans_Arabic, Inter, Space_Grotesk } from "next/font/google";
import { isLocale, locales } from "@/content/types";
import { profile } from "@/content/profile";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const title = `${profile.shortName[lang]} — ${profile.role[lang]}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s · ${profile.shortName[lang]}` },
    description: profile.metaDescription[lang],
    authors: [{ name: profile.name.en, url: SITE_URL }],
    creator: profile.name.en,
    // Files in public/, not in app/: Next.js adds a hash to those, and Google wants an icon address that never changes.
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      ],
      apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    },
    openGraph: { siteName: profile.shortName[lang] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`${inter.variable} ${display.variable} ${arabic.variable} antialiased`}
    >
      <body>
        {children}
        {/* Vercel Web Analytics: no cookies. The script exists only on Vercel, so other builds leave it out. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
