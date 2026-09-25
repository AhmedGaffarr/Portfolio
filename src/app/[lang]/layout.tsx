import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { InlineScript } from "@/components/layout/InlineScript";
import { Navbar } from "@/components/layout/Navbar";
import { hasLocale, localeMeta, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteUrl } from "@/lib/site";
import "../globals.css";

// Self-hosted fonts (no build-time network, no layout shift)
const manrope = localFont({
  src: "../../fonts/Manrope-Variable.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const inter = localFont({
  src: "../../fonts/Inter-Variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

// Arabic glyphs only — Latin text keeps Manrope/Inter via the font stack.
const arabic = localFont({
  src: [
    { path: "../../fonts/PlexArabic-400.woff2", weight: "400" },
    { path: "../../fonts/PlexArabic-500.woff2", weight: "500" },
    { path: "../../fonts/PlexArabic-600.woff2", weight: "600" },
    { path: "../../fonts/PlexArabic-700.woff2", weight: "700" },
  ],
  variable: "--font-arabic",
  display: "swap",
  preload: false,
});

/** Runs before first paint: applies the saved theme (dark by default). */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: dict.meta.title, template: `%s — ${dict.meta.title.split(" — ")[0]}` },
    description: dict.meta.description,
    alternates: { canonical: `/${lang}`, languages: { en: "/en", ar: "/ar" } },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      type: "website",
      url: `/${lang}`,
      locale: lang === "ar" ? "ar_EG" : "en_US",
      images: [{ url: `/og/${lang}.jpg`, width: 1200, height: 630, alt: dict.meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`/og/${lang}.jpg`],
    },
  };
}

export const viewport: Viewport = { themeColor: "#0B0D10" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html
      lang={lang}
      dir={localeMeta[lang].dir}
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable} ${arabic.variable}`}
    >
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-signal focus:px-4 focus:py-2 focus:text-on-signal"
        >
          {dict.nav.skipToContent}
        </a>
        <Navbar lang={lang} dict={dict.nav} />
        {children}
        <Footer lang={lang} dict={dict.footer} />
      </body>
    </html>
  );
}
