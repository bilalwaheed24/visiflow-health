export const site = {
  name: "Visiflow.health",
  legalName: "Visiflow Health",
  tagline: "Smarter Medical Billing. Faster Payments.",
  url: "https://visiflowhealth.com",
  phone: "571-571-1574",
  phoneHref: "5715711574",
  whatsappNumber: "15715711574",
  email: "info@visiflow.health",
  supportEmail: "support@visiflow.health",
  locationLabel: "Based in Virginia",
  address: {
    street: "8610 Lamont Ct",
    city: "Manassas",
    state: "VA",
    zip: "20110",
    country: "US",
  },
  hours: "Mon – Fri, 8:00 AM – 7:00 PM EST",
  social: {
    linkedin: "https://www.linkedin.com/company/visiflow-health",
    facebook: "https://www.facebook.com/visiflowhealth",
    x: "https://x.com/visiflowhealth",
  },
  // Single-page site: the primary CTA scrolls to the contact form. No booking system, no CRM.
  ctaAnchor: "#contact",
  ctaLabel: "Get a Free Practice Audit",
  heroCtaLabel: "Get Your Free Practice Audit",
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
