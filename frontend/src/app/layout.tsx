import type { Metadata, Viewport } from "next";
import CookieBanner from "@/components/CookieBanner";
import JsonLd from "@/components/JsonLd";
import { OG_IMAGE, organizationGraph } from "@/lib/seo";
import { SITE } from "@/lib/site";
import "./globals.css";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  applicationName: SITE.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/chakravega_logo.png",
    shortcut: "/images/chakravega_logo.png",
    apple: "/images/chakravega_logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#06090F",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/*
          The design system references "Inter Tight" / "Inter" by name in inline
          styles across every section, so the stylesheet is loaded directly
          instead of through next/font (whose hashed family names would require
          rewriting each of those inline styles).
        */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className="antialiased">
        <JsonLd data={organizationGraph()} />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
