"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ReactNode } from "react";
import type { Direction } from "@/lib/types";

type AnimatedTransitionProps = {
  stepKey: string | number;
  direction: Direction;
  children: ReactNode;
};

const variants = {
  enter: (direction: Direction) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: Direction) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.98,
  }),
};

export function AnimatedTransition({
  stepKey,
  direction,
  children,
}: AnimatedTransitionProps) {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={stepKey}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
          x: { type: "spring", stiffness: 320, damping: 32 },
          opacity: { duration: 0.22 },
          scale: { duration: 0.22 },
        }}
        className="flex h-full w-full flex-col"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
