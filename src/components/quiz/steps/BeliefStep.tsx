"use client";

import { useState } from "react";
import { QuizCard } from "../QuizCard";
import { AnswerButton } from "../AnswerButton";
import type { AnswerOption } from "@/lib/types";

const OPTIONS: AnswerOption[] = [
  { id: "yes", label: "Sim" },
  { id: "want-to-learn", label: "Quero aprender" },
  { id: "doubts", label: "Ainda tenho dúvidas" },
];

type BeliefStepProps = {
  value?: string;
  onSelect: (value: string) => void;
};

export function BeliefStep({ value, onSelect }: BeliefStepProps) {
  const [selected, setSelected] = useState(value);

  const handleSelect = (id: string) => {
    setSelected(id);
    window.setTimeout(() => onSelect(id), 280);
  };

  return (
    <QuizCard
      title="Depois de assistir ao vídeo..."
      description="Você acredita que aumentar a exposição dos anúncios pode gerar mais oportunidades de venda?"
    >
      <div className="flex flex-col gap-3">
        {OPTIONS.map((option) => (
          <AnswerButton
            key={option.id}
            label={option.label}
            selected={selected === option.id}
            onClick={() => handleSelect(option.id)}
          />
        ))}
      </div>
    </QuizCard>
  );
}
