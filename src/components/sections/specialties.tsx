import {
  ClipboardCheck,
  RefreshCw,
  Monitor,
  AlertCircle,
  Headphones,
  ShieldCheck,
  Code2,
  Siren,
  HeartPulse,
  CheckCheck,
  BadgeCheck,
  BarChart3,
  Wallet,
  Accessibility,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { SmoothAnchor } from "@/components/shared/smooth-anchor";
import { specialtyList, type SpecialtyIconId } from "@/data/specialties";

const icons: Record<SpecialtyIconId, LucideIcon> = {
  ClipboardCheck,
  RefreshCw,
  Monitor,
  AlertCircle,
  Headphones,
  ShieldCheck,
  Code2,
  Siren,
  HeartPulse,
  CheckCheck,
  BadgeCheck,
  BarChart3,
  Wallet,
  Accessibility,
};

export function Specialties() {
  return (
    <section
      id="specialties"
      aria-labelledby="specialties-heading"
      className="scroll-mt-24 bg-surface py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <SectionHeading
          id="specialties-heading"
          eyebrow="Specialties Served"
          title="Billing Expertise Across Every Major Specialty"
          align="center"
          className="mx-auto"
        />
        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {specialtyList.map((specialty, index) => {
            const Icon = icons[specialty.icon];
            return (
              <Reveal key={specialty.name} delay={(index % 6) * 60} as="li">
                <div className="flex h-full items-start gap-4 rounded-[14px] border border-mint-border bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.06)] transition-all duration-[220ms] ease-out hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_28px_rgba(21,156,92,0.12)]">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-mint">
                    <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-lg font-semibold text-foreground">
                      {specialty.name}
                    </span>
                    <p className="mt-1 text-sm leading-[1.5] text-muted-foreground">
                      {specialty.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <div className="mt-10 flex justify-center md:justify-end">
          <Button asChild size="lg" className="bg-primary hover:bg-primary-hover">
            <SmoothAnchor href="#contact">View All Medical Specialties</SmoothAnchor>
          </Button>
        </div>
      </div>
    </section>
  );
}
