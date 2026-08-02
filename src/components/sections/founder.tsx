import Image from "next/image";
import { Reveal } from "@/components/shared/reveal";
import { site } from "@/config/site";

export function Founder() {
  const { founder } = site;

  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="scroll-mt-24 bg-mint py-20 md:py-28"
    >
      <div className="mx-auto max-w-3xl px-6 text-center md:px-8">
        <Reveal>
          <p className="text-eyebrow text-sm font-bold uppercase tracking-[0.14em] text-primary">
            From Our Founder
          </p>
          <h2
            id="founder-heading"
            className="mt-3 text-[2rem] font-bold leading-[1.15] md:text-[2.75rem]"
          >
            Built Because Billing Shouldn&apos;t Cost You Your Evenings
          </h2>

          {founder.photo ? (
            <Image
              src={founder.photo}
              alt={`${founder.name}, ${founder.title} of ${site.legalName}`}
              width={88}
              height={88}
              className="mx-auto mt-8 rounded-full object-cover"
            />
          ) : (
            <div
              className="mx-auto mt-8 flex h-[88px] w-[88px] items-center justify-center rounded-full bg-primary text-3xl font-bold text-white"
              aria-hidden="true"
            >
              {founder.initial}
            </div>
          )}

          <p className="mt-8 text-xl leading-[1.65] text-foreground">
            &ldquo;{founder.statement}&rdquo;
          </p>
          <p className="mt-6 text-lg font-bold">
            {founder.name} — {founder.title}, {site.legalName}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
