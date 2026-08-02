import { Counter } from "@/components/shared/counter";
import { Reveal } from "@/components/shared/reveal";
import { stats } from "@/data/stats";

export function Stats() {
  return (
    <section
      id="trust"
      aria-labelledby="trust-heading"
      className="bg-mint py-20 md:py-28"
    >
      <h2 id="trust-heading" className="sr-only">
        Trusted results
      </h2>
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 80}
              className="text-center"
            >
              <p className="text-4xl font-extrabold text-primary-deep md:text-5xl">
                <Counter
                  target={stat.numeric}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-2 text-base font-medium text-muted-foreground">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
        <p className="mt-12 text-center text-lg font-medium text-primary-deep">
          Trusted by independent practices across all 50 states.
        </p>
      </div>
    </section>
  );
}
