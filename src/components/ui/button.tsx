import {
  cloneElement,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
} from "react";

import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Style the single child element (usually a link) instead of rendering a button. */
  asChild?: boolean;
};

const baseClasses =
  "inline-flex items-center justify-center rounded-pill text-sm font-medium transition-[color,background-color,border-color,scale] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60";

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4",
  md: "h-11 px-6",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-accent-ink hover:bg-accent-soft",
  secondary: "border border-line-strong bg-surface hover:border-accent hover:bg-surface-raised",
  ghost: "text-muted hover:bg-surface-raised hover:text-ink",
};

export function Button({
  className,
  variant = "secondary",
  size = "md",
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(baseClasses, sizeClasses[size], variantClasses[variant], className);

  if (!asChild) {
    return (
      <button type="button" className={classes} {...props}>
        {children}
      </button>
    );
  }

  if (!isValidElement(children)) {
    throw new Error("Button: `asChild` requires a single React element child.");
  }

  const child = children as ReactElement<{ className?: string }>;
  return cloneElement(child, { ...props, className: cn(classes, child.props.className) });
}
