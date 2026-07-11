"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { QUIZ_STEPS, TOTAL_STEPS } from "@/lib/constants";
import type { Direction, QuizAnswers } from "@/lib/types";
import { AnimatedTransition } from "./AnimatedTransition";
import { QuizHeader } from "./QuizHeader";
import { WelcomeStep } from "./steps/WelcomeStep";
import { RevenueStep } from "./steps/RevenueStep";
import { AdsCountStep } from "./steps/AdsCountStep";
import { ChallengeStep } from "./steps/ChallengeStep";
import { PaidAdsStep } from "./steps/PaidAdsStep";
import { BeliefStep } from "./steps/BeliefStep";

const VideoSection = dynamic(
  () => import("./VideoSection").then((m) => m.VideoSection),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-1 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
      </div>
    ),
  }
);

const LoadingSection = dynamic(
  () => import("./LoadingSection").then((m) => m.LoadingSection),
  { ssr: false }
);

const ResultsSection = dynamic(
  () => import("./ResultsSection").then((m) => m.ResultsSection),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-1 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
      </div>
    ),
  }
);

export function Quiz() {
  const [step, setStep] = useState<number>(QUIZ_STEPS.WELCOME);
  const [direction, setDirection] = useState<Direction>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [videoMounted, setVideoMounted] = useState(false);

  useEffect(() => {
    if (step === QUIZ_STEPS.VIDEO) {
      setVideoMounted(true);
    }
  }, [step]);

  const goTo = useCallback((next: number, dir: Direction = 1) => {
    setDirection(dir);
    setStep(next);
  }, []);

  const goNext = useCallback(() => {
    goTo(Math.min(step + 1, TOTAL_STEPS), 1);
  }, [goTo, step]);

  const goBack = useCallback(() => {
    if (step <= QUIZ_STEPS.WELCOME) return;
    if (step === QUIZ_STEPS.RESULTS) {
      goTo(QUIZ_STEPS.BELIEF, -1);
      return;
    }
    goTo(step - 1, -1);
  }, [goTo, step]);

  const handleLoadingComplete = useCallback(() => {
    goTo(QUIZ_STEPS.RESULTS);
  }, [goTo]);

  const updateAnswer = useCallback(
    <K extends keyof QuizAnswers>(key: K, value: QuizAnswers[K]) => {
      setAnswers((prev) => ({ ...prev, [key]: value }));
      goNext();
    },
    [goNext]
  );

  const showBack =
    step > QUIZ_STEPS.WELCOME &&
    step !== QUIZ_STEPS.LOADING &&
    step !== QUIZ_STEPS.RESULTS;

  const isVideoStep = step === QUIZ_STEPS.VIDEO;

  const renderStep = () => {
    switch (step) {
      case QUIZ_STEPS.WELCOME:
        return <WelcomeStep onStart={goNext} />;
      case QUIZ_STEPS.REVENUE:
        return (
          <RevenueStep
            value={answers.revenue}
            onSelect={(v) => updateAnswer("revenue", v)}
          />
        );
      case QUIZ_STEPS.ADS_COUNT:
        return (
          <AdsCountStep
            value={answers.adsCount}
            onSelect={(v) => updateAnswer("adsCount", v)}
          />
        );
      case QUIZ_STEPS.CHALLENGE:
        return (
          <ChallengeStep
            value={answers.challenge}
            onSelect={(v) => updateAnswer("challenge", v)}
          />
        );
      case QUIZ_STEPS.PAID_ADS:
        return (
          <PaidAdsStep
            value={answers.paidAds}
            onSelect={(v) => updateAnswer("paidAds", v)}
          />
        );
      case QUIZ_STEPS.BELIEF:
        return (
          <BeliefStep
            value={answers.belief}
            onSelect={(v) => updateAnswer("belief", v)}
          />
        );
      case QUIZ_STEPS.LOADING:
        return <LoadingSection onComplete={handleLoadingComplete} />;
      case QUIZ_STEPS.RESULTS:
        return <ResultsSection revenueId={answers.revenue} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <QuizHeader
        currentStep={step}
        totalSteps={TOTAL_STEPS}
        showBack={showBack}
        onBack={goBack}
      />

      <main className="relative mx-auto flex w-full max-w-xl flex-1 flex-col overflow-x-hidden overflow-y-auto px-4 py-6 sm:px-6 sm:py-8">
        {/* Player permanece montado após a primeira visita (evita remount da Vturb) */}
        {videoMounted && (
          <div
            className={
              isVideoStep
                ? "relative flex flex-1 flex-col"
                : "pointer-events-none fixed left-[-100vw] top-0 z-[-1] w-full max-w-xl opacity-0"
            }
            aria-hidden={!isVideoStep}
          >
            <VideoSection onContinue={goNext} />
          </div>
        )}

        {!isVideoStep && (
          <AnimatedTransition stepKey={step} direction={direction}>
            {renderStep()}
          </AnimatedTransition>
        )}
      </main>

      <footer className="border-t border-slate-100/80 py-3 text-center">
        <p className="text-[11px] text-slate-400">
          © {new Date().getFullYear()} Método Multiplicador de Visitas™ · Todos
          os direitos reservados
        </p>
      </footer>
    </div>
  );
}
