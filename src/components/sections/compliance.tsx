import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";

const chips = [
  "HIPAA Compliant",
  "BAA Provided",
  "AES-256 Encryption",
  "Role-Based Access Control",
  "Annual Staff Training",
];

export function Compliance() {
  return (
    <section
      id="compliance"
      aria-labelledby="compliance-heading"
      className="scroll-mt-24 bg-primary-deep py-20 text-white md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 text-center md:px-8">
        <Reveal>
          <ShieldCheck
            className="mx-auto h-12 w-12 text-accent"
            aria-hidden="true"
          />
          <h2
            id="compliance-heading"
            className="mx-auto mt-5 max-w-[26ch] text-[2rem] font-bold leading-[1.15] md:text-[2.75rem]"
          >
            Your Data Is Protected at Every Step
          </h2>
          <p className="mx-auto mt-5 max-w-[68ch] text-lg leading-[1.7] text-white/85">
            Visiflow.health operates under full HIPAA compliance.{" "}
            <strong className="font-bold text-white">
              Protected health information is encrypted in transit and at
              rest, access is restricted by role, activity is logged and
              audited
            </strong>
            , and every team member completes annual HIPAA training. We sign
            a{" "}
            <strong className="font-bold text-white">
              Business Associate Agreement (BAA)
            </strong>{" "}
            with every client before a single claim is touched.
          </p>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white"
              >
                {chip}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
