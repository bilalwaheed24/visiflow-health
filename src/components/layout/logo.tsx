import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({
  light = false,
  showSubline = true,
  className,
}: {
  light?: boolean;
  showSubline?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg
        width="48"
        height="48"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="h-10 w-10 shrink-0 md:h-12 md:w-12"
      >
        <circle cx="18" cy="18" r="17" stroke="#34D399" strokeWidth="1.5" />
        <path
          d="M4 19h5l2.5-7 4 14 3-10 2 3h11.5"
          stroke="#159C5C"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <div className="leading-tight">
        <span
          className={cn(
            "text-[1.75rem] font-extrabold tracking-tight md:text-[2.1rem]",
            light ? "text-white" : "text-foreground"
          )}
        >
          Visiflow<span className="text-primary">.health</span>
        </span>
        {showSubline && (
          <p
            className={cn(
              "text-xs font-medium md:text-[13px]",
              light ? "text-white/70" : "text-muted-foreground"
            )}
          >
            Medical Billing &amp; RCM Company
          </p>
        )}
      </div>
      <span className="sr-only">{site.name}</span>
    </div>
  );
}
