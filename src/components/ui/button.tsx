import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonStyles = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "font-display font-bold tracking-[0.01em]",
    "transition-colors duration-150 ease-[var(--ease-industrial)]",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        // Ink on orange rather than white: 6.4:1 against #FF6100 versus
        // 3.0:1 for white, so the brand orange stays at full strength.
        primary:
          "bg-orange text-ink hover:bg-orange-600 hover:text-white active:bg-orange-700 active:text-white shadow-[0_1px_0_0_rgba(0,0,0,0.18)]",
        navy: "bg-navy text-warm-white hover:bg-deep active:bg-ink",
        outline:
          "border border-navy/35 bg-transparent text-navy hover:border-navy hover:bg-navy hover:text-warm-white",
        "outline-light":
          "border border-white/35 bg-transparent text-warm-white hover:border-white hover:bg-white hover:text-ink",
        ghost: "text-navy hover:bg-navy/[0.06]",
        "ghost-light": "text-warm-white hover:bg-white/10",
        danger: "bg-error text-white hover:bg-[#b93a3a]",
      },
      size: {
        sm: "h-9 px-3 text-[0.8125rem] rounded-sm",
        md: "h-11 px-4 text-sm rounded-sm",
        lg: "h-13 px-5 text-base rounded-sm",
        xl: "h-15 px-7 text-base sm:text-lg rounded-sm",
        icon: "h-11 w-11 rounded-sm",
      },
      block: { true: "w-full", false: "" },
    },
    defaultVariants: { variant: "primary", size: "md", block: false },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {}

export function Button({
  className,
  variant,
  size,
  block,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonStyles({ variant, size, block }), className)}
      {...props}
    />
  );
}

export interface ButtonLinkProps
  extends React.ComponentProps<typeof Link>,
    VariantProps<typeof buttonStyles> {}

export function ButtonLink({
  className,
  variant,
  size,
  block,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonStyles({ variant, size, block }), className)}
      {...props}
    />
  );
}

/** For tel: / mailto: and other non-router destinations. */
export interface AnchorButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonStyles> {}

export function AnchorButton({
  className,
  variant,
  size,
  block,
  ...props
}: AnchorButtonProps) {
  return (
    <a
      className={cn(buttonStyles({ variant, size, block }), className)}
      {...props}
    />
  );
}

export { buttonStyles };
