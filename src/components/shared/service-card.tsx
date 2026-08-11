"use client";

import { useId, useState } from "react";
import {
  ChevronDown,
  ClipboardCheck,
  RefreshCw,
  Monitor,
  AlertCircle,
  Headphones,
  ShieldCheck,
  Code2,
  Siren,
  HeartPulse,
  CheckCheck,
  BadgeCheck,
  BarChart3,
  Wallet,
  Accessibility,
  type LucideIcon,
} from "lucide-react";
import type { Service, ServiceIconId } from "@/data/services";
import { cn } from "@/lib/utils";

export const serviceIcons: Record<ServiceIconId, LucideIcon> = {
  ClipboardCheck,
  RefreshCw,
  Monitor,
  AlertCircle,
  Headphones,
  ShieldCheck,
  Code2,
  Siren,
  HeartPulse,
  CheckCheck,
  BadgeCheck,
  BarChart3,
  Wallet,
  Accessibility,
};

export function ServiceCard({ service }: { service: Service }) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();
  const Icon = serviceIcons[service.icon];

  return (
    <div className="group rounded-[14px] border border-mint-border bg-white p-8 shadow-[0_1px_3px_rgba(16,24,40,0.06)] transition-all duration-[220ms] ease-out hover:-translate-y-1 hover:border-accent hover:shadow-[0_12px_28px_rgba(21,156,92,0.12)]">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint">
        <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-[1.375rem] font-bold leading-[1.3]">
        {service.title}
      </h3>
      <p
        id={contentId}
        className={cn(
          "mt-3 text-lg leading-[1.7] text-muted-foreground",
          !expanded && "line-clamp-3"
        )}
      >
        {service.summary}
      </p>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls={contentId}
        className="mt-4 inline-flex min-h-[48px] items-center gap-1.5 text-base font-semibold text-primary underline-offset-4 hover:underline"
      >
        {expanded ? "Show Less" : "Read More"}
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform duration-200",
            expanded && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
