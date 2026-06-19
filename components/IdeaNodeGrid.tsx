"use client";

import { motion } from "framer-motion";
import { ideaNodes } from "@/data/site";
import { MotionSection } from "@/components/MotionSection";

export function IdeaNodeGrid() {
  return (
    <MotionSection className="py-24 md:py-32">
      <div className="section-shell">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
            Shared Mechanisms
          </p>
          <h2 className="text-4xl leading-tight text-ink md:text-6xl">
            Recurring parts of the same machine.
          </h2>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-0 hidden md:block">
            <div className="absolute left-1/2 top-0 h-full w-px bg-ink/10" />
            <div className="absolute left-0 right-0 top-1/2 h-px bg-ink/10" />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ideaNodes.map((node, index) => (
              <motion.div
                key={node.term}
                className="group relative min-h-[168px] overflow-hidden border border-ink/10 bg-white/50 p-5 shadow-hairline backdrop-blur transition hover:border-ink/35 hover:bg-ink hover:text-white"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.035, duration: 0.45 }}
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="h-2.5 w-2.5 rounded-full bg-ink transition group-hover:bg-white" />
                  <span className="text-xs text-muted transition group-hover:text-white/55">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-2xl text-ink transition group-hover:text-white">
                  {node.term}
                </h3>
                <p className="mt-4 translate-y-3 text-sm leading-6 text-muted opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:text-white/72 group-hover:opacity-100">
                  {node.explanation}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
