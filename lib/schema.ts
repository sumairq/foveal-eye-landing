import { clinic } from "@/content/clinic";
import { team } from "@/content/team";
import { absoluteUrl } from "./routes";
import type { Service } from "@/content/services/_types";
import type { FAQ } from "@/content/faqs";

const ADDRESS_NODE = {
  "@type": "PostalAddress",
  streetAddress: `${clinic.address.street}, ${clinic.address.suite}`,
  addressLocality: clinic.address.city,
  addressRegion: clinic.address.region,
  postalCode: clinic.address.postal,
  addressCountry: clinic.address.country,
};

const HOURS_NODE = [
  { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "18:00" },
  { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday",   opens: "08:00", closes: "16:00" },
  { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "13:00" },
];

export function medicalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "MedicalClinic"],
    "@id": absoluteUrl("/#organization"),
    name: clinic.name,
    legalName: clinic.legalName,
    description: clinic.description,
    url: absoluteUrl("/"),
    telephone: clinic.phone,
    email: clinic.email,
    medicalSpecialty: "Ophthalmology",
    address: ADDRESS_NODE,
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.geo.lat,
      longitude: clinic.geo.lng,
    },
    openingHoursSpecification: HOURS_NODE,
    sameAs: Object.values(clinic.social),
    foundingDate: String(clinic.established),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#org"),
    name: clinic.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/logo.svg"),
    sameAs: Object.values(clinic.social),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: absoluteUrl("/"),
    name: clinic.name,
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function physicianSchema(member: typeof team[number]) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: `${member.name}, ${member.credentials}`,
    description: member.shortBio,
    medicalSpecialty: "Ophthalmology",
    worksFor: { "@id": absoluteUrl("/#organization") },
    url: absoluteUrl("/team"),
  };
}

export function medicalProcedureSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.title,
    description: service.lede,
    url: absoluteUrl(`/${service.slug}`),
    procedureType:
      service.category === "Surgical" ? "Surgical" : "TherapeuticProcedure",
    bodyLocation: "Eye",
    preparation: service.expectations.find((e) => e.heading === "Before")?.body,
    followup: service.expectations.find((e) => e.heading === "After")?.body,
    howPerformed: service.process.map((p) => p.title).join("; "),
  };
}

export function faqPageSchema(items: FAQ[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
