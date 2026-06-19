"use client";

import { motion } from "framer-motion";
import { fieldNotes } from "@/data/site";
import { MotionSection } from "@/components/MotionSection";

export function FieldNotesPreview() {
  return (
    <MotionSection id="field-notes" className="py-24 md:py-32">
      <div className="section-shell">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
              Field Notes
            </p>
            <h2 className="text-4xl leading-tight text-ink md:text-6xl">
              Working observations from the architecture.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Mock posts now. Later, this space becomes an editable activity
            stream for Author X.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {fieldNotes.map((post, index) => (
            <motion.article
              key={post.title}
              className="min-h-[260px] border border-ink/10 bg-white/52 p-6 shadow-hairline backdrop-blur transition hover:-translate-y-1 hover:border-ink/30"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
            >
              <div className="mb-10 flex items-center justify-between text-xs text-muted">
                <span>{post.label}</span>
                <span>{post.date}</span>
              </div>
              <h3 className="text-2xl leading-7 text-ink">{post.title}</h3>
              <p className="mt-5 text-sm leading-6 text-muted">{post.excerpt}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
