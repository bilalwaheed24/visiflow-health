"use client";

import { Mail, MapPin, Phone, Printer, Clock } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { LinkedInIcon, FacebookIcon, XIcon } from "@/components/shared/social-icons";
import { SmoothAnchor } from "@/components/shared/smooth-anchor";
import { useLegalModals } from "@/components/shared/legal-modals-provider";
import { services } from "@/data/services";
import { site, fullAddress } from "@/config/site";

const companyLinks = [
  { href: "#home", label: "Home" },
  { href: "#why-us", label: "Why Us" },
  { href: "#process", label: "Process" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  const { openLegal } = useLegalModals();

  return (
    <footer className="bg-primary-deep text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo light showSubline={false} />
            <p className="mt-4 max-w-[32ch] text-sm text-white/75">
              HIPAA-compliant medical billing and revenue cycle management for
              modern US healthcare practices.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visiflow.health on LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visiflow.health on Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={site.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visiflow.health on X"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <XIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white/60">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <SmoothAnchor
                    href={`#services`}
                    className="text-[15px] text-white/80 hover:text-accent"
                  >
                    {service.title}
                  </SmoothAnchor>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white/60">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <SmoothAnchor
                    href={link.href}
                    className="text-[15px] text-white/80 hover:text-accent"
                  >
                    {link.label}
                  </SmoothAnchor>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white/60">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-[15px] text-white/80">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={site.phoneHref} className="hover:text-accent">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Printer className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {site.fax}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="hover:text-accent">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {fullAddress}
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {site.hours}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-3 px-6 py-6 pb-24 text-sm text-white/70 md:flex-row md:justify-between md:px-8 md:pb-6">
          <p>© 2026 {site.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => openLegal("privacy")}
              className="hover:text-accent"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => openLegal("terms")}
              className="hover:text-accent"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => openLegal("hipaa")}
              className="hover:text-accent"
            >
              HIPAA Notice
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
