"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

/** Afunda o botão em cima da sombra dura ao passar o mouse e ao clicar (só quando habilitado). */
const PRESSIONAR =
  "shadow-nb enabled:hover:translate-x-0.5 enabled:hover:translate-y-0.5 enabled:hover:shadow-nb-press enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-none disabled:shadow-none";

// Cada variante define a própria cor de borda: o cn só junta as classes, sem resolver conflitos.
const VARIANT_CLASSES: Record<Variant, string> = {
  // Azul do ícone com texto escuro: o branco sobre esse azul não tem contraste suficiente.
  primary: `border-linha bg-primary-500 text-ink-950 ${PRESSIONAR} disabled:bg-ink-200 disabled:text-ink-500 dark:disabled:bg-ink-800 dark:disabled:text-ink-500`,
  secondary: `border-linha bg-white text-ink-900 ${PRESSIONAR} enabled:hover:bg-ink-50 disabled:text-ink-400 disabled:bg-ink-50 dark:bg-ink-900 dark:text-ink-50 dark:enabled:hover:bg-ink-800 dark:disabled:text-ink-600 dark:disabled:bg-ink-900`,
  ghost:
    "border-transparent bg-transparent text-ink-700 hover:bg-ink-100 active:bg-ink-200 disabled:text-ink-300 dark:text-ink-200 dark:hover:bg-ink-800 dark:active:bg-ink-700 dark:disabled:text-ink-600",
  danger: `border-linha bg-danger-600 text-white ${PRESSIONAR} disabled:bg-ink-200 disabled:text-ink-500 dark:disabled:bg-ink-800 dark:disabled:text-ink-500`,
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-11 px-4 text-sm gap-2 sm:h-10",
  lg: "h-12 px-6 text-base gap-2",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    leftIcon,
    rightIcon,
    fullWidth,
    className,
    children,
    disabled,
    type = "button",
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-xl border-2 font-semibold transition duration-100",
        "disabled:cursor-not-allowed",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : leftIcon}
      <span>{children}</span>
      {!loading && rightIcon}
    </button>
  );
});
