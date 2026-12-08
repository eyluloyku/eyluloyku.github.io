import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/content/profile";
import "./globals.css";

// latin-ext is required for Turkish characters such as Ş and ğ.
const serif = Newsreader({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const title = `${profile.name} · Machine Learning Research, ETH Zürich`;
const ogImage = { url: "/og.png", width: 1200, height: 630, alt: profile.name };

export const metadata: Metadata = {
  // Absolute URLs (canonical link, preview image) need the deployed site URL.
  ...(profile.siteUrl && {
    metadataBase: new URL(profile.siteUrl),
    alternates: { canonical: "/" },
  }),
  title,
  description: profile.description,
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: [
    profile.name,
    "machine learning",
    "generative models",
    "computer vision",
    "scientific machine learning",
    "ETH Zürich",
  ],
  openGraph: {
    type: "profile",
    firstName: profile.givenName,
    lastName: profile.familyName,
    title,
    description: profile.description,
    siteName: profile.name,
    locale: "en_GB",
    ...(profile.siteUrl && { url: "/", images: [ogImage] }),
  },
  twitter: {
    card: profile.siteUrl ? "summary_large_image" : "summary",
    title,
    description: profile.description,
    ...(profile.siteUrl && { images: [ogImage.url] }),
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only rounded-[3px] bg-ink px-3 py-2 font-sans text-sm text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
