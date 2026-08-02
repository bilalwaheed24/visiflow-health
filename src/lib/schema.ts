import { site, fullAddress } from "@/config/site";
import { services } from "@/data/services";
import { faqs } from "@/data/faqs";

export function buildMedicalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "ProfessionalService"],
    name: site.legalName,
    url: site.url,
    logo: `${site.url}/logo.svg`,
    image: `${site.url}/og-image.png`,
    telephone: site.phone,
    faxNumber: site.fax,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 38.8904,
      longitude: -77.4319,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "08:00",
      closes: "19:00",
    },
    areaServed: "United States",
    sameAs: [site.social.linkedin, site.social.facebook, site.social.x],
    priceRange: "$$",
    description:
      "HIPAA-compliant medical billing, coding, credentialing, and revenue cycle management for US healthcare practices.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone,
      contactType: "customer service",
      email: site.email,
      areaServed: "US",
      availableLanguage: "English",
    },
  };
}

export function buildServiceSchemas() {
  return services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    name: service.title,
    description: service.summary,
    provider: {
      "@type": "MedicalBusiness",
      name: site.legalName,
    },
    areaServed: "United States",
  }));
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export { fullAddress };
