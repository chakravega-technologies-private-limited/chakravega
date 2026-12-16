import type { Metadata } from "next";
import { COMPANIES, SITE, SITE_URL } from "./site";

export const absoluteUrl = (path = "/"): string => new URL(path, SITE_URL).toString();

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const OG_IMAGE = {
  url: absoluteUrl("/og-image.png"),
  width: 1200,
  height: 630,
  alt: `${SITE.name} — ${SITE.tagline}`,
};

type Address = {
  street: string;
  locality: string;
  region: string;
  postalCode?: string;
  country: string;
};

const postalAddress = (address: Address) => ({
  "@type": "PostalAddress",
  streetAddress: address.street,
  addressLocality: address.locality,
  addressRegion: address.region,
  ...(address.postalCode ? { postalCode: address.postalCode } : {}),
  addressCountry: address.country,
});

export function companyId(slug: string, website: string, path?: string): string {
  return `${path ? absoluteUrl(path) : website}#organization`;
}

/** Organization + WebSite JSON-LD graph, rendered once in the root layout. */
export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE.name,
        legalName: SITE.legalName,
        alternateName: SITE.shortName,
        url: SITE.url,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/images/chakravega_logo.png"),
        },
        image: absoluteUrl("/images/chakravega_logo.png"),
        description: SITE.longDescription,
        foundingDate: SITE.founded,
        slogan: SITE.tagline,
        identifier: {
          "@type": "PropertyValue",
          propertyID: "CIN",
          value: SITE.cin,
        },
        email: SITE.email,
        telephone: SITE.phone,
        address: postalAddress(SITE.addresses.registered),
        areaServed: { "@type": "Country", name: "India" },
        knowsAbout: [
          "Artificial intelligence",
          "Industrial intelligence",
          "Satellite radar remote sensing (PS-InSAR)",
          "Mining safety and land subsidence",
          "Geospatial analytics",
          "Digital infrastructure engineering",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: SITE.email,
            telephone: SITE.phone,
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
        ],
        subOrganization: COMPANIES.map((company) => ({
          "@type": "Organization",
          "@id": companyId(company.slug, company.website, company.path),
          name: company.name,
          url: company.website,
          description: company.description,
          parentOrganization: { "@id": ORGANIZATION_ID },
        })),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en-IN",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function softwareApplicationLd(input: {
  name: string;
  description: string;
  url: string;
  category: string;
  featureList: string[];
  id?: string;
  language?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": input.id ?? `${input.url}#software`,
    name: input.name,
    description: input.description,
    url: input.url,
    applicationCategory: input.category,
    operatingSystem: "Web, Android",
    inLanguage: input.language ?? "en-IN",
    featureList: input.featureList,
    publisher: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": ORGANIZATION_ID },
  };
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Set false for pages that should stay out of the index. */
  index?: boolean;
};

/** Builds complete, consistent per-route metadata (canonical, OG, Twitter). */
export function buildMetadata({
  title,
  description,
  path,
  keywords,
  index = true,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    ...(keywords && keywords.length ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: SITE.name,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
