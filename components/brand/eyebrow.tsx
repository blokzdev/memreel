import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  tone?: "gold" | "stone" | "cream";
}

/*
 * Eyebrow label — small uppercase tracking-wide kicker above headlines.
 * Used sparingly. Marketing surfaces and section openings only.
 */
export function Eyebrow({ children, className, tone = "gold" }: EyebrowProps) {
  const toneClass =
    tone === "cream"
      ? "text-[var(--color-cream)]"
      : tone === "stone"
        ? "text-[var(--color-stone)]"
        : "text-[var(--color-gold-warm)]";
  return (
    <span
      className={cn(
        "inline-block text-xs font-medium uppercase tracking-[0.2em]",
        toneClass,
        className,
      )}
    >
      {children}
    </span>
  );
}
