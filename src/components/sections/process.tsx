import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const steps = [
  {
    title: "Free Practice Audit",
    detail:
      "We review your current billing, denials, and AR at no cost and show you exactly where revenue is leaking.",
  },
  {
    title: "Custom Onboarding",
    detail:
      "We integrate with your EHR/PM system, sign the BAA, and configure payer rules for your specialty.",
  },
  {
    title: "We Run Your Billing",
    detail: "Claims scrubbed, submitted, tracked, appealed, and posted — daily.",
  },
  {
    title: "You Get Paid & See Everything",
    detail:
      "Transparent monthly reporting on collections, denials, and days in AR.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-24 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <SectionHeading
          id="process-heading"
          eyebrow="How It Works"
          title="Four Steps From Audit to Getting Paid"
          align="center"
          className="mx-auto"
        />
        <div className="relative mt-14 grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-[2px] bg-mint-border md:block"
          />
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 100} className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mt-5 text-[1.375rem] font-bold leading-[1.3]">
                {step.title}
              </h3>
              <p className="mt-2 text-lg leading-[1.7] text-muted-foreground">
                {step.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
