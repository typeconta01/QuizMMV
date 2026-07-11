"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type PrimaryButtonProps = {
  children: ReactNode;
  variant?: "primary" | "cta" | "ghost";
  fullWidth?: boolean;
  loading?: boolean;
  href?: string;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
};

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary:
    "bg-brand-600 text-white shadow-lg shadow-brand-600/20 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/25 focus-visible:ring-brand-200 active:scale-[0.98]",
  cta: "bg-cta-500 text-white shadow-lg shadow-cta-500/25 hover:bg-cta-600 hover:shadow-xl hover:shadow-cta-500/30 focus-visible:ring-cta-200 active:scale-[0.98] text-lg py-5",
  ghost:
    "bg-transparent text-slate-600 hover:bg-slate-100 focus-visible:ring-slate-200",
};

export function PrimaryButton({
  children,
  variant = "primary",
  fullWidth = true,
  loading = false,
  disabled,
  href,
  className = "",
  onClick,
}: PrimaryButtonProps) {
  const classes = `${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`;
  const content = loading ? (
    <span className="flex items-center gap-2">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      Assistindo...
    </span>
  ) : (
    children
  );

  if (href) {
    return (
      <motion.a href={href} whileTap={{ scale: 0.98 }} className={classes}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      whileTap={disabled || loading ? undefined : { scale: 0.98 }}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {content}
    </motion.button>
  );
}
