"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, BadgeCheck, Lock } from "lucide-react";
import {
  CHECKOUT_URL,
  COURSE_NAME,
  COURSE_OLD_PRICE,
  COURSE_PRICE,
} from "@/lib/constants";
import { PrimaryButton } from "./PrimaryButton";

const BADGES = [
  { icon: Lock, label: "Pagamento Seguro" },
  { icon: Zap, label: "Acesso Imediato" },
  { icon: ShieldCheck, label: "Garantia" },
];

export function OfferCard() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 26 }}
        className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-2xl shadow-slate-200/70"
      >
        <div className="bg-gradient-to-br from-brand-600 to-brand-700 px-6 py-5 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-100">
            Oferta especial
          </p>
          <h1 className="mt-1.5 text-xl font-bold leading-snug sm:text-2xl">
            {COURSE_NAME}
          </h1>
        </div>

        <div className="px-6 py-8 text-center sm:px-8">
          <p className="text-sm text-slate-400 line-through">
            De R${COURSE_OLD_PRICE}
          </p>
          <div className="mt-1 flex items-end justify-center gap-1">
            <span className="mb-2 text-lg font-medium text-slate-500">R$</span>
            <span className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
              {COURSE_PRICE}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-500">
            Pagamento único · Acesso vitalício
          </p>

          <div className="mt-8">
            <PrimaryButton
              href={CHECKOUT_URL}
              variant="cta"
              className="text-[17px]"
            >
              Quero aprender agora
            </PrimaryButton>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {BADGES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 text-xs font-medium text-slate-500"
              >
                <Icon className="h-3.5 w-3.5 text-success-500" />
                {label}
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <BadgeCheck className="h-3.5 w-3.5" />
            Mais de 2.000 vendedores já aplicaram o método
          </div>
        </div>
      </motion.div>
    </div>
  );
}
