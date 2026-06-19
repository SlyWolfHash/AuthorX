"use client";

import { motion } from "framer-motion";
import { books } from "@/data/site";
import { BrushLines } from "@/components/BrushLines";
import { MotionSection } from "@/components/MotionSection";

export function ArchitectureMap() {
  return (
    <MotionSection id="books" className="py-24 md:py-32">
      <div className="section-shell">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
              The Architecture
            </p>
            <h2 className="max-w-3xl text-4xl leading-tight text-ink md:text-6xl">
              Six investigations connected by one operating thesis.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-muted">
            Truth, attack, transformation, stability, analysis, and application
            are not separate shelves. They are linked pressure points.
          </p>
        </div>

        <div className="map-grid relative overflow-x-auto border border-ink/10 bg-white/48 p-5 shadow-soft-depth backdrop-blur md:p-8">
          <BrushLines
            variant="map"
            className="left-10 top-8 h-[340px] w-[920px] opacity-55"
          />
          <div className="relative min-w-[1040px] pb-6 pt-10">
            <motion.div
              aria-hidden="true"
              className="absolute left-[90px] right-[90px] top-[102px] h-px bg-ink/25"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              style={{ transformOrigin: "left" }}
            />

            <div className="grid grid-cols-6 gap-5">
              {books.map((book, index) => (
                <motion.article
                  key={book.id}
                  className="relative flex min-h-[318px] flex-col border border-ink/12 bg-field/88 p-5 transition hover:-translate-y-1 hover:border-ink/30 hover:bg-white"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: index * 0.08, duration: 0.55 }}
                >
                  <div className="absolute -top-[29px] left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border border-ink bg-field" />
                  <span className="mb-7 text-xs text-muted">
                    0{book.id}
                  </span>
                  <h3 className="text-xl leading-6 text-ink">{book.title}</h3>
                  <p className="mt-5 text-sm font-semibold text-graphite">
                    {book.question}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-muted">
                    {book.function}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
