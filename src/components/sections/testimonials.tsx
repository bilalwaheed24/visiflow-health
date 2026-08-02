"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
// PLACEHOLDER DATA — see src/data/testimonials.ts. Real, permissioned client
// quotes must replace these before launch (FTC testimonial rule).
import { testimonials } from "@/data/testimonials";

function initials(name: string) {
  return name
    .replace(/,.*$/, "")
    .split(" ")
    .filter((part) => /^[A-Z]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  return (
    <div className="flex h-full flex-col rounded-[14px] border border-mint-border bg-white p-8 shadow-[0_1px_3px_rgba(16,24,40,0.06)]">
      <div className="flex gap-1 text-primary" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <span className="sr-only">Rated 5 out of 5 stars</span>
      <p className="mt-4 flex-1 text-lg leading-[1.7] text-foreground">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-bold text-primary-deep">
          {initials(testimonial.name)}
        </div>
        <div>
          <p className="font-bold">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">
            {testimonial.role} · {testimonial.location}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-24 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Client Reviews"
          title="What Practices Say About Working With Us"
          align="center"
          className="mx-auto"
        />

        {/* Desktop: 3-column grid */}
        <div className="mt-12 hidden gap-6 md:grid md:grid-cols-3 md:gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>

        {/* Mobile: carousel with prev/next controls (not swipe-only) */}
        <div className="mt-12 md:hidden">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <div aria-live="polite">
              <TestimonialCard testimonial={testimonials[index]} />
            </div>
          </div>
          <div className="mt-5 flex items-center justify-center gap-4">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="h-12 w-12 rounded-full border-primary text-primary"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </Button>
            <p className="text-sm text-muted-foreground">
              {index + 1} / {total}
            </p>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={goNext}
              aria-label="Next testimonial"
              className="h-12 w-12 rounded-full border-primary text-primary"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
