"use client";

import { motion } from "framer-motion";
import { discussions } from "@/data/site";
import { MotionSection } from "@/components/MotionSection";

export function DiscussionPreview() {
  return (
    <MotionSection id="discussions" className="py-24 md:py-32">
      <div className="section-shell">
        <div className="mb-12 max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
            Discussions
          </p>
          <h2 className="text-4xl leading-tight text-ink md:text-6xl">
            A future room for replies, pressure-testing, and building around
            ideas.
          </h2>
        </div>

        <div className="space-y-3">
          {discussions.map((thread, index) => (
            <motion.article
              key={thread.title}
              className="grid gap-5 border border-ink/10 bg-white/50 p-5 shadow-hairline backdrop-blur transition hover:border-ink/30 md:grid-cols-[1fr_2fr_auto] md:items-center md:p-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
            >
              <div>
                <span className="text-xs uppercase tracking-[0.24em] text-muted">
                  {thread.status}
                </span>
                <h3 className="mt-3 text-2xl leading-7 text-ink">
                  {thread.title}
                </h3>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-muted">
                {thread.prompt}
              </p>
              <div className="border-t border-ink/10 pt-4 text-sm text-graphite md:border-l md:border-t-0 md:pl-6 md:pt-0">
                {thread.replies} mock replies
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
