"use client";

import { QuizCard } from "../QuizCard";
import { PrimaryButton } from "../PrimaryButton";

type WelcomeStepProps = {
  onStart: () => void;
};

export function WelcomeStep({ onStart }: WelcomeStepProps) {
  return (
    <QuizCard
      title="O segredo para vender mais no Mercado Livre sem investir um real em anúncios pagos"
      description="Responda algumas perguntas e descubra o principal gargalo que está impedindo seu crescimento."
    >
      <PrimaryButton onClick={onStart}>Começar</PrimaryButton>
    </QuizCard>
  );
}
