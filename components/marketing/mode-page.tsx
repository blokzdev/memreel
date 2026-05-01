import Link from "next/link";
import { Eyebrow } from "@/components/brand/eyebrow";
import { buttonVariants } from "@/components/ui/button";

export interface ModePageContent {
  eyebrow: string;
  title: string;
  italicWord?: string;
  intro: string;
  bringList: string[];
  weReviewList: string[];
  signInCta: string;
  surface: "memorial" | "living" | "pet";
}

export function ModePage({ content }: { content: ModePageContent }) {
  const isDark = content.surface === "memorial";
  const surfaceClass =
    content.surface === "memorial"
      ? "bg-[var(--color-indigo-deep)] text-[var(--color-cream)]"
      : content.surface === "pet"
        ? "bg-[var(--color-cream-warm)] text-[var(--color-ink)]"
        : "bg-[var(--color-cream)] text-[var(--color-ink)]";

  const subtleText = isDark ? "text-[var(--color-cream)]/75" : "text-[var(--color-ink)]/75";
  const ruleColor = isDark ? "border-[var(--color-cream)]/15" : "border-[var(--color-ink)]/10";

  return (
    <div className={`min-h-screen ${surfaceClass}`}>
      <div className="mx-auto max-w-3xl px-6 pt-16 pb-24 md:pt-24">
        <Eyebrow tone={isDark ? "gold" : "stone"}>{content.eyebrow}</Eyebrow>
        <h1 className="mt-6 font-display text-5xl leading-[1.05] md:text-6xl">
          {content.title}
          {content.italicWord ? (
            <>
              {" "}
              <span className="italic">{content.italicWord}</span>
            </>
          ) : null}
        </h1>
        <p className={`mt-6 text-lg leading-relaxed md:text-xl ${subtleText}`}>
          {content.intro}
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/sign-in"
            className={buttonVariants({
              variant: isDark ? "memorial" : "primary",
              size: "lg",
            })}
          >
            {content.signInCta}
          </Link>
          <Link
            href="/"
            className={buttonVariants({
              variant: isDark ? "ghostOnDark" : "ghost",
              size: "lg",
            })}
          >
            ← Back
          </Link>
        </div>

        <div className={`mt-16 grid gap-10 border-t pt-12 md:grid-cols-2 ${ruleColor}`}>
          <ModeChecklist
            heading="What to bring"
            items={content.bringList}
            subtle={subtleText}
          />
          <ModeChecklist
            heading="What we promise"
            items={content.weReviewList}
            subtle={subtleText}
          />
        </div>

        <p className={`mt-16 text-sm italic ${subtleText}`}>
          Your originals are sacred. We never delete them.
        </p>
      </div>
    </div>
  );
}

function ModeChecklist({
  heading,
  items,
  subtle,
}: {
  heading: string;
  items: string[];
  subtle: string;
}) {
  return (
    <div>
      <h3 className="font-display text-xl">{heading}</h3>
      <ul className="mt-4 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className={`text-sm leading-relaxed ${subtle}`}>
            <span className="mr-2 text-[var(--color-gold-warm)]">·</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
