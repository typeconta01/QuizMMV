"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { COURSE_NAME } from "@/lib/constants";
import { PrimaryButton } from "../PrimaryButton";

const CHECKLIST = [
  "Estratégia completa",
  "Passo a passo",
  "Exemplos práticos",
  "Atualizações futuras",
  "Acesso imediato",
];

type PresentationStepProps = {
  onContinue: () => void;
};

export function PresentationStep({ onContinue }: PresentationStepProps) {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
      <div className="mb-8 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
          A solução
        </p>
        <h1 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {COURSE_NAME}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-slate-500 sm:text-base">
          Neste treinamento você aprenderá uma estratégia para aumentar a
          exposição dos seus anúncios, atrair mais visitantes e criar mais
          oportunidades de venda no Mercado Livre sem depender de anúncios
          pagos.
        </p>
      </div>

      <div className="mb-8 space-y-2.5">
        {CHECKLIST.map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 * index, duration: 0.3 }}
            className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3.5 shadow-sm"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success-500 text-white">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
            <span className="text-sm font-medium text-slate-800">{item}</span>
          </motion.div>
        ))}
      </div>

      <PrimaryButton onClick={onContinue}>Ver oferta</PrimaryButton>
    </div>
  );
}
