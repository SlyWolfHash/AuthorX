import { MotionSection } from "@/components/MotionSection";

export function ProblemSection() {
  return (
    <MotionSection id="about" className="py-28 md:py-36">
      <div className="section-shell grid gap-12 md:grid-cols-[0.78fr_1.22fr] md:items-start">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
            The Problem
          </p>
          <div className="thin-rule w-full" />
        </div>
        <div>
          <p className="max-w-3xl text-3xl leading-tight text-ink md:text-5xl">
            Most people inherit lenses before they can examine them.
          </p>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-graphite">
            They mistake recognition for understanding, labels for analysis,
            narratives for reality, and comfort for freedom.
          </p>
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {[
              "recognition / understanding",
              "labels / analysis",
              "narratives / reality",
              "comfort / freedom",
            ].map((pair) => (
              <div
                key={pair}
                className="border border-ink/10 bg-white/42 px-5 py-4 text-sm text-graphite shadow-hairline backdrop-blur"
              >
                {pair}
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
