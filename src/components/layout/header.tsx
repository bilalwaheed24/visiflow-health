"use client";

import { useEffect, useState } from "react";
import {
  Menu,
  Brain,
  Filter,
  Radiation,
  Bone,
  HeartPulse,
  Apple,
  Smile,
  Droplet,
  Sun,
  Baby,
  Ribbon,
  Bandage,
  Flower,
  Ear,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Logo } from "@/components/layout/logo";
import { navLinks, megaMenuLabels } from "@/components/layout/nav-links";
import { SmoothAnchor } from "@/components/shared/smooth-anchor";
import { site } from "@/config/site";
import { specialties } from "@/data/specialties";
import { cn } from "@/lib/utils";

type ServiceMenuIconId =
  | "Brain"
  | "Filter"
  | "Radiation"
  | "Bone"
  | "HeartPulse"
  | "Apple"
  | "Smile"
  | "Droplet"
  | "Sun"
  | "Baby"
  | "Ribbon"
  | "Bandage"
  | "Flower"
  | "Ear";

// Hardcoded independently of data/specialties.ts so this dropdown always shows
// the medical-specialty list regardless of what the Specialty section displays.
const serviceMenuItems: { name: string; icon: ServiceMenuIconId }[] = [
  { name: "Mental Health Billing", icon: "Brain" },
  { name: "Nephrology Billing", icon: "Filter" },
  { name: "Radiology Billing", icon: "Radiation" },
  { name: "Orthopedic Billing", icon: "Bone" },
  { name: "Cardiology Billing", icon: "HeartPulse" },
  { name: "Dietitian Billing", icon: "Apple" },
  { name: "Dental Billing", icon: "Smile" },
  { name: "Urology Billing", icon: "Droplet" },
  { name: "Dermatology Billing", icon: "Sun" },
  { name: "Pediatric Billing", icon: "Baby" },
  { name: "Oncology Billing", icon: "Ribbon" },
  { name: "Wound Care Billing", icon: "Bandage" },
  { name: "Allergy Billing", icon: "Flower" },
  { name: "ENT Billing", icon: "Ear" },
];

const serviceMenuIcons: Record<ServiceMenuIconId, LucideIcon> = {
  Brain,
  Filter,
  Radiation,
  Bone,
  HeartPulse,
  Apple,
  Smile,
  Droplet,
  Sun,
  Baby,
  Ribbon,
  Bandage,
  Flower,
  Ear,
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow",
        scrolled ? "border-border shadow-sm" : "border-transparent"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex h-24 max-w-[1200px] items-center justify-between px-6 md:px-8">
        <SmoothAnchor href="#home" className="shrink-0">
          <Logo />
        </SmoothAnchor>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => {
            const hasMegaMenu = (megaMenuLabels as readonly string[]).includes(
              link.label
            );
            return (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => hasMegaMenu && setOpenMenu(link.label)}
                onMouseLeave={() => hasMegaMenu && setOpenMenu(null)}
              >
                <SmoothAnchor
                  href={link.href}
                  className={cn(
                    "relative py-1 text-[17px] font-medium text-foreground/80 hover:text-foreground",
                    activeHash === link.href &&
                      "text-foreground after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:bg-primary"
                  )}
                >
                  {link.label}
                </SmoothAnchor>

                {hasMegaMenu && link.label === "Services" && (
                  <div
                    className={cn(
                      "absolute left-1/2 top-full z-50 w-[640px] max-w-[90vw] -translate-x-1/2 pt-3 transition-all duration-150",
                      openMenu === link.label
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                    )}
                  >
                    <div className="rounded-[14px] border border-mint-border bg-white p-5 shadow-lg">
                      <div className="grid grid-cols-3 gap-2">
                        {serviceMenuItems.map((specialty) => {
                          const Icon = serviceMenuIcons[specialty.icon];
                          return (
                            <SmoothAnchor
                              key={specialty.name}
                              href="#contact"
                              onNavigate={() => setOpenMenu(null)}
                              className="flex items-center gap-2.5 rounded-lg p-2 hover:bg-mint"
                            >
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint">
                                <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                              </span>
                              <span className="text-sm font-medium text-primary-deep">
                                {specialty.name}
                              </span>
                            </SmoothAnchor>
                          );
                        })}
                      </div>
                      <div className="mt-3 flex justify-end border-t border-mint-border pt-3">
                        <SmoothAnchor
                          href="#specialties"
                          onNavigate={() => setOpenMenu(null)}
                          className="inline-flex min-h-[40px] items-center rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-hover"
                        >
                          View All Medical Specialties
                        </SmoothAnchor>
                      </div>
                    </div>
                  </div>
                )}

                {hasMegaMenu && link.label !== "Services" && (
                  <div
                    className={cn(
                      "absolute left-1/2 top-full z-50 w-[320px] -translate-x-1/2 pt-3 transition-all duration-150",
                      openMenu === link.label
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                    )}
                  >
                    <div className="rounded-[14px] border border-mint-border bg-white p-4 shadow-lg">
                      <div className="flex flex-wrap gap-2">
                        {specialties.map((specialty) => (
                          <SmoothAnchor
                            key={specialty}
                            href="#contact"
                            onNavigate={() => setOpenMenu(null)}
                            className="rounded-full bg-mint px-3.5 py-1.5 text-sm font-medium text-primary-deep hover:bg-mint-border"
                          >
                            {specialty}
                          </SmoothAnchor>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button asChild size="lg" className="min-h-[48px] bg-primary hover:bg-primary-hover">
            <SmoothAnchor href={site.ctaAnchor}>{site.ctaLabel}</SmoothAnchor>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="flex h-12 w-12 items-center justify-center rounded-md lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="flex w-full flex-col bg-white sm:max-w-full">
          <SheetHeader>
            <SheetTitle>
              <Logo showSubline={false} />
            </SheetTitle>
          </SheetHeader>
          <nav
            aria-label="Mobile"
            className="flex flex-1 flex-col gap-1 px-6"
          >
            {navLinks.map((link) => (
              <SmoothAnchor
                key={link.href}
                href={link.href}
                onNavigate={() => setMobileOpen(false)}
                className="min-h-[48px] border-b border-border py-4 text-[22px] font-medium"
              >
                {link.label}
              </SmoothAnchor>
            ))}
          </nav>
          <div className="p-6">
            <Button
              asChild
              size="lg"
              className="min-h-[48px] w-full bg-primary hover:bg-primary-hover"
            >
              <SmoothAnchor
                href={site.ctaAnchor}
                onNavigate={() => setMobileOpen(false)}
              >
                {site.ctaLabel}
              </SmoothAnchor>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
