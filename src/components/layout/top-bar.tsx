import { Mail, MapPin, Phone } from "lucide-react";
import { site, fullAddress } from "@/config/site";

export function TopBar() {
  return (
    <div className="hidden bg-primary-deep text-white md:block">
      <div className="mx-auto flex h-11 max-w-[1200px] items-center justify-between px-6 text-sm md:px-8">
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-1.5 hover:text-accent"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {site.email}
          </a>
          <a
            href={`tel:${site.phoneHref}`}
            className="flex items-center gap-1.5 hover:text-accent"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {site.phone}
          </a>
        </div>
        <p className="flex items-center gap-1.5 text-white/85">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {fullAddress}
        </p>
        <span className="flex items-center gap-1.5 text-white/85">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {site.locationLabel}
        </span>
      </div>
    </div>
  );
}
