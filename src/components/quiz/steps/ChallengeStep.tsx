"use client";

import { useState } from "react";
import { QuizCard } from "../QuizCard";
import { AnswerButton } from "../AnswerButton";
import type { AnswerOption } from "@/lib/types";

const OPTIONS: AnswerOption[] = [
  { id: "few-visits", label: "Poucas visitas" },
  { id: "few-sales", label: "Poucas vendas" },
  { id: "competition", label: "Concorrência" },
  { id: "unknown", label: "Não sei" },
];

type ChallengeStepProps = {
  value?: string;
  onSelect: (value: string) => void;
};

export function ChallengeStep({ value, onSelect }: ChallengeStepProps) {
  const [selected, setSelected] = useState(value);

  const handleSelect = (id: string) => {
    setSelected(id);
    window.setTimeout(() => onSelect(id), 280);
  };

  return (
    <QuizCard title="Qual é seu maior desafio hoje?">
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
