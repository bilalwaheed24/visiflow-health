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
    <div className={cn("flex items-center gap-2.5", className)}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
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
            "text-3xl font-extrabold tracking-tight",
            light ? "text-white" : "text-foreground"
          )}
        >
          Visiflow<span className="text-primary">.health</span>
        </span>
        {showSubline && (
          <p
            className={cn(
              "text-[11px] font-medium",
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
