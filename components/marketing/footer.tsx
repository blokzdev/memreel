import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-[var(--color-ink)]/10 bg-[var(--color-cream)]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-3 max-w-xs text-sm text-[var(--color-stone)]">
              The lives we keep. memreel is the AI memory company — restored archives,
              reverent reels, and a private memory agent for the people we love.
            </p>
          </div>
          <FooterCol title="Product">
            <Link href="/tribute">Tribute</Link>
            <Link href="/legacy">Living Legacy</Link>
            <Link href="/pet">Pet</Link>
            <Link href="/pricing">Pricing</Link>
          </FooterCol>
          <FooterCol title="Company">
            <Link href="/about">About</Link>
            <Link href="mailto:hello@memreel.ai">Contact</Link>
          </FooterCol>
          <FooterCol title="Legal">
            <Link href="/legal/privacy">Privacy</Link>
            <Link href="/legal/terms">Terms</Link>
            <Link href="/legal/consent">Consent</Link>
          </FooterCol>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-[var(--color-ink)]/10 pt-6 text-xs text-[var(--color-stone)] md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} memreel. All rights reserved.</span>
          <span className="italic">Your originals are sacred. We never delete them.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-stone)]">
        {title}
      </p>
      <ul className="flex flex-col gap-2 text-sm text-[var(--color-ink)]/80 [&_a]:transition-colors [&_a:hover]:text-[var(--color-ink)]">
        {Array.isArray(children)
          ? children.map((child, i) => <li key={i}>{child}</li>)
          : <li>{children}</li>}
      </ul>
    </div>
  );
}
