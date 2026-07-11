"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

type AnswerButtonProps = {
  selected?: boolean;
  label: string;
  onClick?: () => void;
  className?: string;
};

export function AnswerButton({
  selected = false,
  label,
  onClick,
  className = "",
}: AnswerButtonProps) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.985 }}
      whileHover={{ scale: 1.01 }}
      onClick={onClick}
      className={`group relative flex w-full items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 text-left text-[15px] font-medium transition-colors duration-200 sm:text-base ${
        selected
          ? "border-brand-500 bg-brand-50 text-brand-700 shadow-[0_0_0_4px_rgba(37,99,235,0.08)]"
          : "border-slate-200 bg-white text-slate-800 hover:border-brand-300 hover:bg-slate-50"
      } ${className}`}
    >
      <span className="pr-2 leading-snug">{label}</span>
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
          selected
            ? "bg-brand-500 text-white"
            : "border-2 border-slate-200 bg-white group-hover:border-brand-300"
        }`}
      >
        {selected && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </motion.span>
        )}
      </span>
    </motion.button>
  );
}
