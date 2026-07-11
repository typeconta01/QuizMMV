"use client";

import type { ReactNode } from "react";

type QuizCardProps = {
  children: ReactNode;
  className?: string;
  title?: string;
  description?: string;
};

export function QuizCard({
  children,
  className = "",
  title,
  description,
}: QuizCardProps) {
  return (
    <div
      className={`mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-1 ${className}`}
    >
      {(title || description) && (
        <div className="mb-8 text-center sm:mb-10">
          {title && (
            <h1 className="text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {title}
            </h1>
          )}
          {description && (
            <p className="mx-auto mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-slate-500 sm:text-base">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
