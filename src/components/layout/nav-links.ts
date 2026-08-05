export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#why-us", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#specialties", label: "Specialization" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

// Nav labels that reveal a hover mega-menu of specialties (desktop only).
export const megaMenuLabels = ["Services", "Specialization"] as const;
