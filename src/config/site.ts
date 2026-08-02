export const site = {
  name: "Visiflow.health",
  legalName: "Visiflow Health LLC",
  owner: "Saad",
  founder: {
    name: "Saad",
    title: "Founder",
    initial: "S",
    photo: undefined as string | undefined,
    statement:
      "I started Visiflow.health after watching good practices lose real money to preventable denials and slow follow-up. Billing isn't glamorous work, but it decides whether a clinic stays independent. Our promise is simple: certified people who know your specialty, complete transparency in what we're doing and what it's earning you, and a real person you can call. If we're not measurably improving your collections, you shouldn't keep us.",
  },
  tagline: "Smarter Medical Billing. Faster Payments.",
  url: "https://visiflowhealth.com",
  phone: "(888) 555-0142",
  phoneHref: "tel:+18885550142",
  fax: "(855) 555-0198",
  email: "info@visiflowhealth.com",
  supportEmail: "support@visiflowhealth.com",
  address: {
    street: "4501 Daly Drive, Suite 300",
    city: "Chantilly",
    state: "VA",
    zip: "20151",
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
