import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

/*
 * Button — reverent default. No bouncy hover.
 * `variant="memorial"` = gold-on-indigo (used inside memorial surfaces).
 *
 * For link-styled buttons, render a Next <Link> with className={buttonVariants(...)}.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors duration-200 ease-[var(--ease-reverent)] focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-indigo-deep)] text-[var(--color-cream)] hover:bg-[var(--color-indigo-mid)]",
        memorial:
          "bg-[var(--color-gold-warm)] text-[var(--color-ink)] hover:bg-[var(--color-gold-soft)]",
        ghost:
          "bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-mist)]",
        ghostOnDark:
          "bg-transparent text-[var(--color-cream)] hover:bg-[rgba(245,240,232,0.08)]",
        outline:
          "border border-[var(--color-indigo-deep)]/15 bg-transparent text-[var(--color-ink)] hover:border-[var(--color-indigo-deep)]/40",
        link:
          "text-[var(--color-indigo-deep)] underline-offset-4 hover:underline px-0 h-auto",
      },
      size: {
        sm: "h-9 px-3",
        md: "h-11 px-5",
        lg: "h-12 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export { Button, buttonVariants };
