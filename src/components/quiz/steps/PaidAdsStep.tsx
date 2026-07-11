"use client";

import { useState } from "react";
import { QuizCard } from "../QuizCard";
import { AnswerButton } from "../AnswerButton";
import type { AnswerOption } from "@/lib/types";

const OPTIONS: AnswerOption[] = [
  { id: "yes", label: "Sim" },
  { id: "no", label: "Não" },
  { id: "used-to", label: "Já investi" },
];

type PaidAdsStepProps = {
  value?: string;
  onSelect: (value: string) => void;
};

export function PaidAdsStep({ value, onSelect }: PaidAdsStepProps) {
  const [selected, setSelected] = useState(value);

  const handleSelect = (id: string) => {
    setSelected(id);
    window.setTimeout(() => onSelect(id), 280);
  };

  return (
    <QuizCard title="Você já investe em anúncios pagos?">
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
