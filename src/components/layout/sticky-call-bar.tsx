"use client";

import { useEffect, useState } from "react";
import { Phone, Mail } from "lucide-react";
import { SmoothAnchor } from "@/components/shared/smooth-anchor";
import { site } from "@/config/site";

export function StickyCallBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-white shadow-[0_-4px_16px_rgba(16,24,40,0.12)] md:hidden">
      <a
        href={site.phoneHref}
        className="flex min-h-[56px] items-center justify-center gap-2 bg-primary text-base font-semibold text-white"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        Call Now
      </a>
      <SmoothAnchor
        href={site.ctaAnchor}
        className="flex min-h-[56px] items-center justify-center gap-2 border-l border-primary text-base font-semibold text-primary"
      >
        <Mail className="h-5 w-5" aria-hidden="true" />
        Get a Quote
      </SmoothAnchor>
    </div>
  );
}
