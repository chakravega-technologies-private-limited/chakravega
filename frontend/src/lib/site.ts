/**
 * Single source of truth for corporate data, links and SEO defaults.
 * Every reference to the group, its companies and contact details
 * should read from here so the site stays consistent.
 */

export const SITE_URL = "https://www.chakravega.com";

export const SITE = {
  name: "Chakravega Technologies",
  legalName: "Chakravega Technologies Private Limited",
  shortName: "Chakravega",
  url: SITE_URL,
  tagline: "Engineering Intelligence for a Safer and Smarter Future",
  title: "Chakravega Technologies | AI, Industrial Intelligence & Deep-Tech Group",
  description:
    "Chakravega Technologies is an Indian deep-tech group building AI, industrial intelligence and digital infrastructure companies such as JhariaWatch.",
  longDescription:
    "Chakravega Technologies Private Limited is an India-based deep-tech holding company that builds and operates technology businesses solving high-stakes problems in mining safety, industrial intelligence, artificial intelligence and digital infrastructure. Its flagship company JhariaWatch uses satellite radar and machine learning to deliver early warning of land subsidence across the Jharia Coalfield.",
  cin: "U62099JH2026PTC028403",
  founded: "2026",
  email: "chakravegatechnologies@gmail.com",
  phone: "+91 72092 13003",
  languages: ["en-IN"],
  areaServed: "IN",
  addresses: {
    registered: {
      street: "C/O Chinta Devi, Village Samudih, P.O. Jhargara, Japla",
      locality: "Palamau",
      region: "Jharkhand",
      postalCode: "822116",
      country: "IN",
    },
    operational: {
      street: "Birsa Institute of Technology (BIT) Sindri",
      locality: "Sindri, Dhanbad",
      region: "Jharkhand",
      postalCode: "828123",
      country: "IN",
    },
  },
  keywords: [
    "Chakravega Technologies",
    "Chakravega",
    "deep-tech company India",
    "AI company Jharkhand",
    "industrial intelligence",
    "JhariaWatch",
    "Jharia coalfield subsidence monitoring",
    "coal mine subsidence early warning",
    "PS-InSAR monitoring India",
    "mining safety technology",
    "PragyaTek Solutions",
    "technology holding company India",
  ],
} as const;

export type CompanySlug = "jhariawatch" | "pragyatek";

export type Company = {
  slug: CompanySlug;
  name: string;
  category: string;
  sector: string;
  website: string;
  /** Internal detail page, when the group hosts one. */
  path?: string;
  description: string;
  status: string;
};

export const COMPANIES: Company[] = [
  {
    slug: "jhariawatch",
    name: "JhariaWatch",
    category: "Industrial Intelligence & Public Safety",
    sector: "Mining safety · Satellite analytics · AI early warning",
    website: "https://jhariawatch.chakravega.com/",
    path: "/products/jhariawatch",
    description:
      "An AI early-warning platform that turns Sentinel-1 radar passes into household-level land-subsidence risk intelligence for the Jharia Coalfield, with bilingual alerts for the families living above underground mine fires.",
    status: "Live",
  },
  {
    slug: "pragyatek",
    name: "PragyaTek Solutions",
    category: "Digital Engineering & IT Services",
    sector: "Web engineering · Cloud · Product delivery",
    website: "https://kamtech-solutions.onrender.com/",
    description:
      "The group's digital engineering arm, delivering web platforms, cloud applications and end-to-end IT solutions for institutions, businesses and public-sector clients.",
    status: "Live",
  },
];

export const getCompany = (slug: CompanySlug): Company =>
  COMPANIES.find((company) => company.slug === slug) as Company;
