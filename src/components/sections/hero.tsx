import { Button } from "@/components/ui/button";
import { SmoothAnchor } from "@/components/shared/smooth-anchor";
import { HeroScene } from "@/components/sections/hero-scene";
import { site } from "@/config/site";

const trustChips = [
  "98% Clean Claim Rate",
  "US-Based Support",
  "No Long-Term Contracts",
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-[88vh] overflow-hidden bg-white"
    >
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[60%]">
        <HeroScene />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent"
      />

      <div className="relative mx-auto flex max-w-[1200px] flex-col items-start px-6 py-24 md:px-8 md:py-32">
        <p className="text-eyebrow text-sm font-bold uppercase tracking-[0.14em] text-primary">
          Medical Billing &amp; Revenue Cycle Management
        </p>
        <h1
          id="hero-heading"
          className="mt-4 max-w-2xl text-[2.75rem] font-extrabold leading-[1.08] tracking-tight md:text-[4rem]"
        >
          Get Paid Faster. Denied Less. Focus on Patients, Not Paperwork.
        </h1>
        <p className="mt-6 max-w-[52ch] text-xl leading-[1.65] text-muted-foreground">
          Visiflow.health is a US-based medical billing and revenue cycle
          management company helping physicians, clinics, and telehealth
          practices <strong className="font-bold text-foreground">increase collections, cut claim denials, and
          eliminate administrative burnout</strong>.
        </p>

        <ul className="mt-8 flex flex-wrap gap-3">
          {trustChips.map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-mint-border bg-mint px-4 py-2 text-sm font-semibold text-primary-deep"
            >
              ✓ {chip}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="min-h-[52px] bg-primary px-8 text-base hover:bg-primary-hover"
          >
            <SmoothAnchor href={site.ctaAnchor}>
              {site.heroCtaLabel} →
            </SmoothAnchor>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="min-h-[52px] border-primary px-8 text-base text-primary hover:bg-mint"
          >
            <SmoothAnchor href="#services">View Our Services</SmoothAnchor>
          </Button>
        </div>
      </div>
    </section>
  );
}
