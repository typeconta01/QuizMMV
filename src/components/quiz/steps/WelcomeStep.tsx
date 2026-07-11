"use client";

import { QuizCard } from "../QuizCard";
import { PrimaryButton } from "../PrimaryButton";

type WelcomeStepProps = {
  onStart: () => void;
};

export function WelcomeStep({ onStart }: WelcomeStepProps) {
  return (
    <QuizCard
      title="Aprenda como dobrar o faturamento da sua loja sem gastar dinheiro com anúncios pagos"
      description="Responda algumas perguntas e descubra o principal gargalo que está impedindo seu crescimento."
    >
      <PrimaryButton onClick={onStart}>Começar</PrimaryButton>
    </QuizCard>
  );
}
