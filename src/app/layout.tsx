import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "@/styles/hero.css";
import "@/styles/site.css";
import "@/styles/deals.css";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/bits";
import { SITE } from "@/config/site";
import { getSiteUrl, isIndexable } from "@/lib/env";
import { organization, website } from "@/lib/jsonld";
import { Analytics } from "@/components/layout/Analytics";

// Self-hosted at build time by next/font (no request to Google from the visitor's browser).
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Impact.com universal tracking tag: rewrites affiliate links and records impressions.
const IMPACT_TAG = `(function(i,m,p,a,c,t){c.ire_o=p;c[p]=c[p]||function(){(c[p].a=c[p].a||[]).push(arguments)};t=a.createElement(m);var z=a.getElementsByTagName(m)[0];t.async=1;t.src=i;z.parentNode.insertBefore(t,z)})('https://utt.impactcdn.com/P-A7838315-3bc8-4c06-bc92-e779b2a5e4c11.js','script','impactStat',document,window);impactStat('transformLinks');impactStat('trackImpression');`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: `${SITE.name}: AI tools and software deals`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: "/brand/logo.webp", apple: "/brand/logo.webp" },
  openGraph: { siteName: SITE.name, locale: SITE.locale, type: "website", images: [{ url: "/media/og-default.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const site = getSiteUrl();
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <script type="text/javascript" dangerouslySetInnerHTML={{ __html: IMPACT_TAG }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <Footer siteName={SITE.name} description={SITE.description} year={new Date().getFullYear()} />
        <JsonLd data={organization(site)} />
        <JsonLd data={website(site)} />
        <Analytics />
      </body>
    </html>
  );
}
