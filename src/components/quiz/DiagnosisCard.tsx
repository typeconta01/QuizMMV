"use client";

import { motion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import { PrimaryButton } from "./PrimaryButton";

type DiagnosisCardProps = {
  onContinue: () => void;
};

export function DiagnosisCard({ onContinue }: DiagnosisCardProps) {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8"
      >
        <div className="mb-6 flex justify-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 18,
              delay: 0.15,
            }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-success-50"
          >
            <CircleCheck
              className="h-9 w-9 text-success-500"
              strokeWidth={2}
            />
          </motion.div>
        </div>

        <h1 className="text-balance text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
          Encontramos o principal gargalo da sua loja.
        </h1>

        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600">
          <p>
            Com base nas suas respostas, tudo indica que sua loja está recebendo{" "}
            <span className="font-semibold text-slate-800">
              menos visitantes do que poderia
            </span>
            .
          </p>
          <p>
            Sem visitantes suficientes existe um limite para o crescimento das
            vendas.
          </p>
          <p>
            Quanto maior a exposição dos seus anúncios para compradores
            relevantes, maior tende a ser o número de oportunidades de venda.
          </p>
        </div>
      </motion.div>

      <div className="mt-8">
        <PrimaryButton onClick={onContinue}>Ver a solução</PrimaryButton>
      </div>
    </div>
  );
}
