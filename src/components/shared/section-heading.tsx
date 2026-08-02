import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-[68ch]",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-eyebrow font-bold uppercase tracking-[0.14em] text-sm",
            light ? "text-accent" : "text-primary"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "mt-3 text-[2rem] leading-[1.15] font-bold md:text-[2.75rem]",
          light ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-4 text-lg leading-[1.65]",
            light ? "text-white/85" : "text-muted-foreground"
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
