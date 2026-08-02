import { SectionHeading } from "@/components/shared/section-heading";
import { specialties } from "@/data/specialties";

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
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {specialties.map((specialty) => (
            <li
              key={specialty}
              className="rounded-full bg-mint px-5 py-2.5 text-base font-medium text-primary-deep"
            >
              {specialty}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
