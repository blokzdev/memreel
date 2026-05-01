import { Footer } from "@/components/marketing/footer";
import { Header } from "@/components/marketing/header";
import { Eyebrow } from "@/components/brand/eyebrow";

export function LegalShell({
  eyebrow,
  title,
  lastUpdated,
  children,
}: {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-6 pt-16 pb-24 md:pt-24">
        <Eyebrow tone="stone">{eyebrow}</Eyebrow>
        <h1 className="mt-3 font-display text-4xl text-[var(--color-ink)] md:text-5xl">
          {title}
        </h1>
        <p className="mt-2 text-xs text-[var(--color-stone)]">
          Last updated {lastUpdated}
        </p>
        <div className="mt-10 flex flex-col gap-5 text-base leading-relaxed text-[var(--color-ink)]/80 [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-[var(--color-ink)] [&_h2]:mt-8 [&_h2]:mb-2 [&_em]:italic [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
