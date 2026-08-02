import { Mail, MapPin, Phone, Printer, Clock } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { LinkedInIcon, FacebookIcon } from "@/components/shared/social-icons";
import { site, fullAddress } from "@/config/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-hidden bg-surface py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--mint-border) 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative mx-auto grid max-w-[1200px] gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <h2
            id="contact-heading"
            className="text-[2rem] font-bold leading-[1.15] md:text-[2.75rem]"
          >
            Contact <span className="text-primary">Us</span>
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-[1.7] text-muted-foreground">
            Ready to stop losing revenue to denials and slow AR? Tell us
            about your practice and get a free, no-obligation billing audit.
          </p>
          <p className="mt-3 max-w-[52ch] text-lg leading-[1.7] text-muted-foreground">
            A dedicated specialist reviews your submission and responds
            within one business day.
          </p>

          <ul className="mt-8 space-y-4 text-lg">
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <a href={site.phoneHref} className="hover:text-primary">
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Printer className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              {site.fax}
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="hover:text-primary">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              {fullAddress}
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              {site.hours}
            </li>
          </ul>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visiflow.health on LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-mint text-primary hover:bg-mint-border"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visiflow.health on Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-mint text-primary hover:bg-mint-border"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
