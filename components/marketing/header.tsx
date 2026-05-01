import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderProps {
  tone?: "light" | "dark";
}

export function Header({ tone = "light" }: HeaderProps) {
  const isDark = tone === "dark";
  const linkClass = cn(
    "text-sm font-medium transition-colors duration-200",
    isDark
      ? "text-[var(--color-cream)]/80 hover:text-[var(--color-cream)]"
      : "text-[var(--color-ink)]/70 hover:text-[var(--color-ink)]",
  );
  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" aria-label="memreel — home">
          <Wordmark tone={isDark ? "cream" : "ink"} />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/tribute" className={linkClass}>
            Tribute
          </Link>
          <Link href="/legacy" className={linkClass}>
            Living Legacy
          </Link>
          <Link href="/pet" className={linkClass}>
            Pet
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/sign-in"
            className={buttonVariants({
              variant: isDark ? "ghostOnDark" : "ghost",
              size: "sm",
            })}
          >
            Sign in
          </Link>
        </div>
      </div>
    </header>
  );
}
