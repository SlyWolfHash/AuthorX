"use client";

import { motion } from "framer-motion";
import { movement } from "@/data/site";
import { MotionSection } from "@/components/MotionSection";

export function ReaderMovement() {
  return (
    <MotionSection className="py-24 md:py-32">
      <div className="section-shell">
        <div className="mb-14 grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <p className="text-xs font-semibold uppercase tracking-[0.36em] text-muted">
            The Reader&apos;s Movement
          </p>
          <h2 className="text-4xl leading-tight text-ink md:text-6xl">
            The sequence is a disciplined change of sight.
          </h2>
        </div>

        <div className="relative">
          <motion.div
            aria-hidden="true"
            className="absolute left-5 top-0 h-full w-px bg-ink/20 md:left-0 md:right-0 md:top-1/2 md:h-px md:w-full"
            initial={{ scaleX: 0, scaleY: 0 }}
            whileInView={{ scaleX: 1, scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            style={{ transformOrigin: "left top" }}
          />
          <div className="grid gap-5 md:grid-cols-6">
            {movement.map((step, index) => (
              <motion.div
                key={step}
                className="relative min-h-[118px] pl-14 md:pl-0 md:pt-16"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.09, duration: 0.5 }}
              >
                <span className="absolute left-[13px] top-1 flex h-4 w-4 items-center justify-center rounded-full border border-ink bg-field md:left-0 md:top-[calc(50%-8px)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                </span>
                <span className="text-xs text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 max-w-[12rem] text-xl leading-6 text-ink">
                  {step}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
