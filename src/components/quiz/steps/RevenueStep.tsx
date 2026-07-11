"use client";

import { useState } from "react";
import { QuizCard } from "../QuizCard";
import { AnswerButton } from "../AnswerButton";
import type { AnswerOption } from "@/lib/types";

const OPTIONS: AnswerOption[] = [
  { id: "until-5k", label: "Até R$ 5 mil" },
  { id: "5k-10k", label: "R$ 5 mil a R$ 10 mil" },
  { id: "10k-30k", label: "R$ 10 mil a R$ 30 mil" },
  { id: "30k-100k", label: "R$ 30 mil a R$ 100 mil" },
  { id: "above-100k", label: "Acima de R$ 100 mil" },
];

type RevenueStepProps = {
  value?: string;
  onSelect: (value: string) => void;
};

export function RevenueStep({ value, onSelect }: RevenueStepProps) {
  const [selected, setSelected] = useState(value);

  const handleSelect = (id: string) => {
    setSelected(id);
    window.setTimeout(() => onSelect(id), 280);
  };

  return (
    <QuizCard
      title="Quanto sua loja fatura por mês no Mercado Livre?"
      description="Essa informação será utilizada para personalizar seu diagnóstico."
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
