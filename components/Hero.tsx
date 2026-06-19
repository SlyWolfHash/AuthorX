"use client";

import { motion } from "framer-motion";
import { BrushLines } from "@/components/BrushLines";

const thesisLines = [
  "If you change the lens, you change the life.",
  "If you change the life, you change the people.",
  "If you change the people, you change the world.",
  "By Allah's Will.",
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-20"
    >
      <div className="noise-layer pointer-events-none absolute inset-0" />
      <BrushLines className="left-1/2 top-1/2 h-[72vh] w-[1120px] -translate-x-1/2 -translate-y-1/2 opacity-80" />
      <div className="pointer-events-none absolute inset-x-0 top-32 h-px bg-ink/10" />
      <div className="pointer-events-none absolute bottom-28 left-0 right-0 h-px bg-ink/10" />

      <motion.svg
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[1180px] -translate-x-1/2 -translate-y-1/2 text-ink/20"
        viewBox="0 0 1180 720"
        fill="none"
      >
        <motion.path
          d="M122 368 C 260 226, 390 520, 552 338 S 823 162, 1052 374"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease: "easeInOut" }}
        />
        <motion.path
          d="M204 188 C 332 318, 462 214, 590 280 C 736 356, 836 486, 1010 208"
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 2.8, ease: "easeInOut", delay: 0.25 }}
        />
        {[122, 315, 552, 790, 1052].map((x, index) => (
          <motion.circle
            key={x}
            cx={x}
            cy={[368, 260, 338, 250, 374][index]}
            r="5"
            fill="currentColor"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.35, 1], opacity: 1 }}
            transition={{
              duration: 2.5,
              delay: 0.4 + index * 0.18,
              repeat: Infinity,
              repeatDelay: 3,
            }}
          />
        ))}
      </motion.svg>

      <div className="section-shell relative z-10">
        <motion.p
          className="mb-8 text-xs font-semibold uppercase tracking-[0.42em] text-muted"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          six books / one architecture
        </motion.p>
        <h1 className="max-w-5xl font-display text-[30pt] leading-tight tracking-normal text-ink">
          {thesisLines.map((line, index) => (
            <motion.span
              key={line}
              className="block"
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.28 + index * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {line}
            </motion.span>
          ))}
        </h1>
      </div>
    </section>
  );
}
