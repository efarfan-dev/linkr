import { useId } from "react";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className={cn("h-9 w-9", className)} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--primary)" }} />
          <stop offset="1" style={{ stopColor: "var(--primary-glow)" }} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${id})`} />
      <path
        d="M32 12l16 6v12c0 10-7 18-16 22-9-4-16-12-16-22V18z"
        fill="none"
        stroke="var(--primary-foreground)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M26 34l-2 2a4 4 0 006 6l2-2M38 30l2-2a4 4 0 00-6-6l-2 2M28 36l8-8"
        fill="none"
        stroke="var(--primary-foreground)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-xl font-extrabold tracking-tight text-foreground">
        Linkr<span className="text-gradient">.</span>
      </span>
    </span>
  );
}
