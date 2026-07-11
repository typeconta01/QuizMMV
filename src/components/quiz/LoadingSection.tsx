"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

type LoadingSectionProps = {
  onComplete: () => void;
  durationMs?: number;
};

const CHECK_ITEMS = [
  "Comparando com vendedores",
  "Calculando potencial",
  "Identificando gargalos",
];

export function LoadingSection({
  onComplete,
  durationMs = 3000,
}: LoadingSectionProps) {
  const [progress, setProgress] = useState(0);
  const [visibleItems, setVisibleItems] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);

      if (elapsed < durationMs * 0.25) setVisibleItems(0);
      else if (elapsed < durationMs * 0.5) setVisibleItems(1);
      else if (elapsed < durationMs * 0.75) setVisibleItems(2);
      else setVisibleItems(3);

      if (elapsed < durationMs) {
        frame = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setVisibleItems(3);
        onComplete();
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [durationMs, onComplete]);

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-2 text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50">
          <motion.div
            className="h-8 w-8 rounded-full border-[3px] border-brand-200 border-t-brand-600"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Analisando suas respostas...
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Preparando o diagnóstico da sua loja
        </p>
      </motion.div>

      <div className="mb-8 w-full space-y-3 text-left">
        {CHECK_ITEMS.map((item, index) => {
          const visible = index < visibleItems;
          return (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -12 }}
              animate={
                visible
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0.25, x: 0 }
              }
              transition={{ duration: 0.35 }}
              className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3.5 shadow-sm"
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full ${
                  visible ? "bg-success-500 text-white" : "bg-slate-100"
                }`}
              >
                {visible && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </span>
              <span
                className={`text-sm font-medium ${
                  visible ? "text-slate-800" : "text-slate-400"
                }`}
              >
                {item}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="w-full">
        <div className="mb-2 flex justify-between text-xs font-medium text-slate-400">
          <span>Progresso</span>
          <span className="tabular-nums">{Math.round(progress)}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
