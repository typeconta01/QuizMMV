"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Check, Lock, TrendingUp } from "lucide-react";
import { COURSE_NAME } from "@/lib/constants";
import { useVturbWatchProgress } from "@/hooks/useVturbWatchProgress";

const VturbPlayer = dynamic(() => import("@/components/VturbPlayer"), {
  ssr: false,
  loading: () => (
    <div
      className="mx-auto w-full max-w-[400px] overflow-hidden rounded-xl bg-black"
      style={{ aspectRatio: "9 / 16" }}
    />
  ),
});

type VideoSectionProps = {
  onContinue: () => void;
};

export function VideoSection({ onContinue }: VideoSectionProps) {
  const { videoCompleted, playerReady } = useVturbWatchProgress();

  const handleContinue = () => {
    if (!videoCompleted) return;
    onContinue();
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-6"
      >
        <div className="mb-5 text-center">
          <div className="mb-3 flex justify-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50">
              <TrendingUp className="h-5 w-5 text-brand-600" />
            </span>
          </div>
          <h1 className="text-balance text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Veja como consegui aumentar o faturamento da minha loja
          </h1>
          <p className="mx-auto mt-2.5 max-w-md text-pretty text-[14px] leading-relaxed text-slate-500 sm:text-[15px]">
            Assista a este vídeo rápido para entender como nasceu o {COURSE_NAME}.
          </p>
        </div>

        <div className="relative">
          <VturbPlayer key="vturb-player-main" />
        </div>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[12px] text-slate-400">
          <Lock className="h-3.5 w-3.5 shrink-0" />
          Este vídeo faz parte do diagnóstico personalizado.
        </p>
      </motion.div>

      <div className="mt-6">
        {videoCompleted && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleContinue}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            className="relative inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-brand-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-brand-600/20 transition-all duration-200 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
          >
            <Check className="h-5 w-5" strokeWidth={2.5} />
            Continuar para meu diagnóstico
          </motion.button>
        )}

        <p className={`text-center text-sm text-slate-400 ${videoCompleted ? "mt-3" : ""}`}>
          {videoCompleted
            ? "Seu diagnóstico está liberado."
            : playerReady
              ? "Assista ao vídeo completo para liberar seu diagnóstico."
              : "Carregando o player..."}
        </p>
      </div>
    </div>
  );
}
