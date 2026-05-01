import { cn } from "@/lib/utils";

interface WordmarkProps {
  className?: string;
  tone?: "ink" | "cream" | "gold";
}

/*
 * memreel wordmark — set in Fraunces, lowercase, with the dot of the 'i' in
 * gold. Carries the brand more than a logo. Reverent before clever.
 */
export function Wordmark({ className, tone = "ink" }: WordmarkProps) {
  const toneClass =
    tone === "cream"
      ? "text-[var(--color-cream)]"
      : tone === "gold"
        ? "text-[var(--color-gold-warm)]"
        : "text-[var(--color-ink)]";

  return (
    <span
      aria-label="memreel"
      className={cn(
        "font-display tracking-tight text-2xl leading-none select-none",
        toneClass,
        className,
      )}
    >
      memree
      <span className="text-[var(--color-gold-warm)]">l</span>
    </span>
  );
}
