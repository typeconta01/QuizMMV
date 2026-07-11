"use client";

import { useState } from "react";
import { QuizCard } from "../QuizCard";
import { AnswerButton } from "../AnswerButton";
import type { AnswerOption } from "@/lib/types";

const OPTIONS: AnswerOption[] = [
  { id: "under-20", label: "Menos de 20" },
  { id: "20-50", label: "20-50" },
  { id: "50-100", label: "50-100" },
  { id: "over-100", label: "Mais de 100" },
];

type AdsCountStepProps = {
  value?: string;
  onSelect: (value: string) => void;
};

export function AdsCountStep({ value, onSelect }: AdsCountStepProps) {
  const [selected, setSelected] = useState(value);

  const handleSelect = (id: string) => {
    setSelected(id);
    window.setTimeout(() => onSelect(id), 280);
  };

  return (
    <QuizCard title="Quantos anúncios você possui hoje?">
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
