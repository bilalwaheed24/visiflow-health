import { CheckCircle2, ShieldCheck, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

type Benefit = {
  label: string;
  detail: string;
  icon?: LucideIcon;
};

const benefits: Benefit[] = [
  {
    label: "Bank-Level Data Security",
    detail:
      "Encrypted systems, signed BAAs, role-based access, and audited workflows on every engagement.",
  },
  {
    label: "Certified Billers & Coders",
    detail:
      "AAPC/AHIMA-credentialed specialists assigned by specialty, not by ticket queue.",
  },
  {
    label: "Transparent Reporting",
    detail: "Monthly collections, denial, and AR dashboards. No black boxes.",
  },
  {
    label: "HIPAA Compliance",
    detail:
      "Full HIPAA-compliant practices — encrypted PHI, signed BAAs, and annual staff training.",
    icon: ShieldCheck,
  },
  {
    label: "Fast 7-Day Onboarding",
    detail:
      "Live on your EHR/PM system in a week, with zero billing downtime.",
  },
  {
    label: "A Dedicated Account Manager",
    detail: "One named human who knows your practice, reachable by direct line.",
  },
];

export function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="scroll-mt-24 bg-surface py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 md:grid-cols-2 md:gap-16 md:px-8">
        <div>
          <SectionHeading
            id="why-us-heading"
            eyebrow="Why Visiflow"
            title="Built for Practices That Want a True Billing Partner"
          />
          <ul className="mt-10 space-y-7">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon ?? CheckCircle2;
              return (
              <Reveal key={benefit.label} delay={index * 60} as="li">
                <div className="flex gap-3">
                  <Icon
                    className="mt-1 h-6 w-6 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <p className="text-lg leading-[1.7]">
                    <span className="font-bold">{benefit.label}</span>
                    {" — "}
                    <span className="text-muted-foreground">
                      {benefit.detail}
                    </span>
                  </p>
                </div>
              </Reveal>
              );
            })}
          </ul>
        </div>

        <Reveal className="flex items-center">
          <div className="w-full rounded-[14px] border border-mint-border bg-mint p-10">
            <p className="text-eyebrow text-sm font-bold uppercase tracking-[0.14em] text-primary">
              The Visiflow Difference
            </p>
            <div className="mt-6 space-y-6">
              <div>
                <p className="text-4xl font-extrabold text-primary-deep">7 Days</p>
                <p className="text-muted-foreground">Average onboarding time</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-primary-deep">0</p>
                <p className="text-muted-foreground">
                  CRM or marketing platforms involved in your data
                </p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-primary-deep">1</p>
                <p className="text-muted-foreground">
                  Dedicated account manager, always reachable
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
