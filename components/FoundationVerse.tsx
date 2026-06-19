"use client";

import { motion } from "framer-motion";
import { foundationVerse } from "@/data/divineOrigin";

const stableFoundation = [
  "M72 336 H312",
  "M92 336 V452 H292 V336",
  "M124 336 V452",
  "M172 336 V452",
  "M220 336 V452",
  "M268 336 V452",
  "M92 390 H292",
  "M112 452 C142 424, 174 424, 204 452",
  "M204 452 C234 424, 266 424, 296 452",
];

const stableTowers = [
  "M104 336 V218 H154 V336",
  "M176 336 V166 H238 V336",
  "M254 336 V238 H300 V336",
  "M82 336 H320",
  "M116 250 H144",
  "M190 202 H224",
  "M264 270 H292",
];

const fracturedFoundation = [
  "M408 336 H648",
  "M424 336 V418",
  "M482 336 V438",
  "M538 336 V398",
  "M596 336 V462",
  "M420 414 L486 404 L548 434 L618 410",
  "M440 456 L500 432 L574 468 L630 442",
];

const fracturedTowers = [
  "M426 336 V226 H482 V336",
  "M514 336 V184 H574 V336",
  "M596 336 V248 H638 V336",
  "M416 336 H654",
  "M454 226 L468 336",
  "M540 184 L524 336",
  "M620 248 L636 336",
];

function ArchitectureField() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-24 h-[520px] w-full text-ink md:top-20 md:h-[620px]"
      viewBox="0 0 720 560"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="verse-line-texture" x="-8%" y="-12%" width="116%" height="130%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.038 0.16"
            numOctaves="2"
            seed="61"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" />
        </filter>
      </defs>

      <path d="M44 336 H676" stroke="currentColor" strokeOpacity="0.11" strokeWidth="1" />
      <path d="M44 390 H676" stroke="currentColor" strokeOpacity="0.055" strokeWidth="1" strokeDasharray="2 14" />
      <path d="M44 452 H676" stroke="currentColor" strokeOpacity="0.055" strokeWidth="1" strokeDasharray="2 14" />
      <path d="M360 120 V506" stroke="currentColor" strokeOpacity="0.075" strokeWidth="1" strokeDasharray="4 18" />

      <motion.g
        filter="url(#verse-line-texture)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55 }}
      >
        {stableFoundation.map((path) => (
          <motion.path
            key={path}
            d={path}
            stroke="#bda483"
            strokeOpacity="0.58"
            strokeWidth="1.8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.15, ease: "easeInOut" }}
          />
        ))}
        {fracturedFoundation.map((path) => (
          <motion.path
            key={path}
            d={path}
            stroke="#bda483"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.15, ease: "easeInOut", delay: 0.08 }}
          />
        ))}
      </motion.g>

      <motion.g
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, delay: 0.55 }}
      >
        {stableTowers.map((path) => (
          <motion.path
            key={path}
            d={path}
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="1.1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.55, ease: "easeInOut" }}
          />
        ))}
      </motion.g>

      <motion.g
        initial={{ opacity: 0, x: 0 }}
        whileInView={{ opacity: 1, x: [0, -2, 2, 0] }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ opacity: { duration: 0.7, delay: 0.62 }, x: { duration: 0.5, delay: 1.25 } }}
      >
        {fracturedTowers.map((path) => (
          <motion.path
            key={path}
            d={path}
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.62, ease: "easeInOut" }}
          />
        ))}
        <path d="M650 336 C632 372, 634 422, 604 474" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="5 9" />
      </motion.g>
    </svg>
  );
}

export function FoundationVerse() {
  return (
    <section className="section-shell relative min-h-screen overflow-hidden pt-32 md:pt-40">
      <ArchitectureField />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.p
          className="mb-20 text-xs font-semibold uppercase tracking-[0.42em] text-muted md:mb-24"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {foundationVerse.reference}
        </motion.p>

        <motion.p
          lang="ar"
          dir="rtl"
          className="mx-auto max-w-5xl text-center text-[clamp(3rem,8.5vw,8.5rem)] leading-[1.45] text-ink [font-family:'Times_New_Roman',serif]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          {foundationVerse.arabic}
        </motion.p>

        <motion.p
          className="mx-auto mt-12 max-w-4xl font-display text-2xl leading-tight text-ink md:mt-16 md:text-4xl"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.75, delay: 1.35 }}
        >
          {foundationVerse.english}
        </motion.p>

        <motion.div
          className="mx-auto mt-14 h-px max-w-3xl bg-ink/18"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 1.65, ease: "easeInOut" }}
          style={{ transformOrigin: "center" }}
        />

        <motion.p
          className="mt-8 text-sm text-muted"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 1.85 }}
        >
          {foundationVerse.caption}
        </motion.p>

        <motion.div
          className="mx-auto max-w-5xl py-24 md:py-32"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
            {foundationVerse.transitionLead}
          </p>
          <p className="font-display text-[clamp(3rem,7vw,7rem)] leading-none text-ink">
            {foundationVerse.transitionQuestion}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
