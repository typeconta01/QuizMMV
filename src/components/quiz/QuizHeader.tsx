"use client";

import { ChevronLeft } from "lucide-react";
import { ProgressBar } from "./ProgressBar";

type QuizHeaderProps = {
  currentStep: number;
  totalSteps: number;
  showBack: boolean;
  onBack: () => void;
};

export function QuizHeader({
  currentStep,
  totalSteps,
  showBack,
  onBack,
}: QuizHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-100/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-3 px-4 pb-3 pt-4 sm:px-6">
        <div className="flex items-center gap-3">
          {showBack ? (
            <button
              type="button"
              onClick={onBack}
              aria-label="Voltar"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
            </button>
          ) : (
            <div className="h-10 w-10 shrink-0" />
          )}

          <div className="flex flex-1 justify-center">
            <Logo />
          </div>

          <div className="h-10 w-10 shrink-0" />
        </div>

        <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
      </div>
    </header>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 shadow-sm shadow-brand-600/30">
        <span className="text-sm font-bold text-white">M</span>
      </div>
      <span className="text-[15px] font-bold tracking-tight text-slate-900">
        MMV<span className="text-brand-600">™</span>
      </span>
    </div>
  );
}
