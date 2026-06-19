"use client";

import { motion } from "framer-motion";
import {
  boundaryClaims,
  claimAssumptions,
  discussionPrompts,
  divineOriginHero,
  failureCriteria,
  humanModel,
  methodBlocks,
  pressureStack,
  structuralGaps,
} from "@/data/divineOrigin";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
      {children}
    </p>
  );
}

function RevealSection({
  id,
  children,
  className = "py-20 md:py-28",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      id={id}
      className={`section-shell ${className}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-110px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}

export function DivineOriginInvestigation() {
  return (
    <>
      <section className="section-shell min-h-[92vh] pt-32 md:pt-40">
        <SectionLabel>{divineOriginHero.subtitle}</SectionLabel>
        <div className="thin-rule mb-10 w-full" />
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <motion.h1
              className="max-w-5xl font-display text-[clamp(3.2rem,8vw,8rem)] leading-none text-ink"
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {divineOriginHero.title}
            </motion.h1>
            <motion.p
              className="mt-10 max-w-3xl text-3xl leading-tight text-ink md:text-5xl"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.75 }}
            >
              &quot;{divineOriginHero.question}&quot;
            </motion.p>
          </div>
          <motion.div
            className="border border-ink/10 bg-white/54 p-6 shadow-hairline backdrop-blur"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.75 }}
          >
            <p className="text-lg leading-8 text-graphite">{divineOriginHero.copy}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#investigation"
                className="border border-ink bg-ink px-5 py-3 text-sm text-white transition hover:bg-field hover:text-ink"
              >
                Enter the investigation
              </a>
              <a
                href="#method"
                className="border border-ink/15 px-5 py-3 text-sm text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              >
                View the method
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <RevealSection id="method">
        <SectionLabel>The Method</SectionLabel>
        <div className="mb-12 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <h2 className="text-4xl leading-tight text-ink md:text-6xl">
            The Method: Elimination
          </h2>
          <p className="border-l border-ink/20 pl-6 text-2xl leading-tight text-ink">
            &quot;Whatever a human can explain, we will not attribute to the divine.&quot;
          </p>
        </div>
        <div className="relative grid gap-4 md:grid-cols-3">
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-1/2 hidden h-px bg-ink/18 md:block" />
          {methodBlocks.map((block, index) => (
            <article
              key={block.title}
              className="relative min-h-[230px] border border-ink/10 bg-white/56 p-6 shadow-hairline backdrop-blur"
            >
              <span className="mb-8 flex h-8 w-8 items-center justify-center rounded-full border border-ink bg-field text-xs">
                {index + 1}
              </span>
              <h3 className="text-2xl leading-tight text-ink">{block.title}</h3>
              <p className="mt-5 text-sm leading-6 text-muted">{block.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 grid gap-3 text-center text-xs uppercase tracking-[0.24em] text-muted md:grid-cols-3">
          <span>Human explanation</span>
          <span>Pressure</span>
          <span>What remains</span>
        </div>
      </RevealSection>

      <RevealSection id="investigation">
        <SectionLabel>The Claim Under Test</SectionLabel>
        <div className="border border-ink/10 bg-white/56 p-6 shadow-soft-depth backdrop-blur md:p-10">
          <blockquote className="font-display text-3xl leading-tight text-ink md:text-5xl">
            &quot;A man named Muhammad, in 7th-century Arabia, received verbatim
            speech from the Creator of existence. He transmitted it without
            alteration. It was preserved without corruption. It contains no
            contradictions. It belongs to no single time or culture. And none
            of it originated in him.&quot;
          </blockquote>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-4">
          {claimAssumptions.map((assumption) => (
            <div
              key={assumption}
              className="border border-ink/10 bg-white/46 p-5 text-sm leading-6 text-graphite shadow-hairline backdrop-blur"
            >
              {assumption}
            </div>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <SectionLabel>The Strongest Human Model</SectionLabel>
        <div className="mb-10 max-w-4xl">
          <h2 className="text-4xl leading-tight text-ink md:text-6xl">
            Do not caricature the skeptic.
          </h2>
          <p className="mt-7 text-lg leading-8 text-graphite">
            Muhammad as sincere, exceptionally intelligent, verbally gifted,
            shaped by a rich oral environment, exposed to Jewish and Christian
            ideas, operating across twenty-three years with time to respond and
            develop.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <ModelPanel title="What the human model can explain" items={humanModel.canExplain} />
          <ModelPanel
            title="Where the human model becomes vulnerable"
            items={humanModel.vulnerabilities}
          />
        </div>
      </RevealSection>

      <RevealSection>
        <SectionLabel>Failure Criteria</SectionLabel>
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-3xl text-4xl leading-tight text-ink md:text-6xl">
            The rules were set before the test.
          </h2>
          <p className="border border-ink/10 bg-white/52 px-5 py-4 text-sm text-graphite shadow-hairline backdrop-blur">
            &quot;No goalposts move after the test begins.&quot;
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <CriteriaPanel
            title="What breaks the divine claim"
            items={failureCriteria.divineBreaks}
          />
          <CriteriaPanel
            title="What breaks the human model"
            items={failureCriteria.humanBreaks}
          />
        </div>
      </RevealSection>

      <RevealSection>
        <SectionLabel>The Pressure Stack</SectionLabel>
        <h2 className="mb-12 max-w-4xl text-4xl leading-tight text-ink md:text-6xl">
          Each test applies a different kind of load.
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pressureStack.map((test, index) => (
            <article
              key={test.name}
              className="group min-h-[172px] border border-ink/10 bg-white/50 p-5 shadow-hairline backdrop-blur transition hover:-translate-y-1 hover:border-ink/35 hover:bg-ink"
            >
              <div className="mb-8 flex items-center justify-between text-xs text-muted transition group-hover:text-white/58">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>pressure applied</span>
              </div>
              <h3 className="text-2xl leading-tight text-ink transition group-hover:text-white">
                {test.name}
              </h3>
              <p className="mt-5 text-sm leading-6 text-muted opacity-0 transition duration-300 group-hover:opacity-100 group-hover:text-white/72">
                {test.description}
              </p>
            </article>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <SectionLabel>Where the Human Model Breaks</SectionLabel>
        <h2 className="mb-12 max-w-4xl text-4xl leading-tight text-ink md:text-6xl">
          Four structural gaps carry the weight of the investigation.
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {structuralGaps.map((gap, index) => (
            <article
              key={gap.title}
              className="min-h-[310px] border border-ink/10 bg-white/56 p-6 shadow-soft-depth backdrop-blur"
            >
              <span className="text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-10 text-3xl leading-tight text-ink">{gap.title}</h3>
              <p className="mt-6 text-base leading-7 text-graphite">{gap.body}</p>
            </article>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <SectionLabel>Complexity Inversion</SectionLabel>
        <div className="mb-12 max-w-4xl">
          <h2 className="text-4xl leading-tight text-ink md:text-6xl">
            The simpler model changes sides.
          </h2>
          <p className="mt-7 text-lg leading-8 text-graphite">
            The human model begins as the simpler explanation. But as each
            anomaly is added, it requires more auxiliary mechanisms. Eventually
            the human-origin explanation becomes more complex than the
            divine-origin model it was meant to replace.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <ComparisonTrack
            title="Human Model"
            steps={[
              "simple at first",
              "auxiliary explanation",
              "auxiliary explanation",
              "auxiliary explanation",
              "overloaded",
            ]}
          />
          <ComparisonTrack
            title="Divine-Origin Model"
            steps={[
              "demanding premise",
              "multiple observations explained as consequences of that premise",
            ]}
          />
        </div>
      </RevealSection>

      <RevealSection>
        <div className="border border-ink/10 bg-white/60 p-8 text-center shadow-soft-depth backdrop-blur md:p-14">
          <SectionLabel>What Remains</SectionLabel>
          <p className="mx-auto max-w-3xl text-3xl leading-tight text-ink md:text-5xl">
            After the weaker models are removed, what remains is not chosen by
            preference. It is what could not be eliminated.
          </p>
          <p className="mt-12 font-display text-[clamp(3rem,8vw,7rem)] leading-none text-ink">
            The human model broke.
            <br />
            The claim remains.
          </p>
        </div>
      </RevealSection>

      <RevealSection>
        <SectionLabel>Boundary of Certainty</SectionLabel>
        <h2 className="mb-10 max-w-4xl text-4xl leading-tight text-ink md:text-6xl">
          What this book does not claim.
        </h2>
        <div className="grid gap-3">
          {boundaryClaims.map((claim) => (
            <div
              key={claim}
              className="border border-ink/10 bg-white/50 p-5 text-sm leading-6 text-graphite shadow-hairline backdrop-blur"
            >
              {claim}
            </div>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <SectionLabel>Discuss the Investigation</SectionLabel>
        <div className="grid gap-3 md:grid-cols-5">
          {discussionPrompts.map((prompt) => (
            <article
              key={prompt}
              className="min-h-[190px] border border-ink/10 bg-white/50 p-5 shadow-hairline backdrop-blur transition hover:-translate-y-1 hover:border-ink/35 hover:bg-white"
            >
              <span className="text-xs uppercase tracking-[0.24em] text-muted">
                mock thread
              </span>
              <h3 className="mt-7 text-xl leading-6 text-ink">{prompt}</h3>
            </article>
          ))}
        </div>
      </RevealSection>

      <RevealSection className="pb-10 pt-20 md:pt-28">
        <div className="border-t border-ink/12 pt-10">
          <p className="max-w-5xl font-display text-[clamp(3rem,8vw,7rem)] leading-none text-ink">
            If the human model is sufficient, demonstrate it.
            <br />
            If the claim is false, break it.
            <br />
            Until then, the text remains.
          </p>
          <p className="mt-12 text-sm font-semibold tracking-[0.24em] text-ink">
            AUTHOR X
          </p>
        </div>
      </RevealSection>
    </>
  );
}

function ModelPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="border border-ink/10 bg-white/52 p-6 shadow-hairline backdrop-blur">
      <h3 className="text-2xl leading-tight text-ink">{title}</h3>
      <ul className="mt-8 space-y-4">
        {items.map((item) => (
          <li key={item} className="border-t border-ink/10 pt-4 text-sm text-graphite">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function CriteriaPanel({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="border border-ink/10 bg-white/52 p-6 shadow-hairline backdrop-blur">
      <h3 className="text-2xl leading-tight text-ink">{title}</h3>
      <div className="mt-8 grid gap-3">
        {items.map((item) => (
          <div key={item} className="border border-ink/10 bg-field/70 p-4 text-sm text-graphite">
            {item}
          </div>
        ))}
      </div>
    </article>
  );
}

function ComparisonTrack({ title, steps }: { title: string; steps: string[] }) {
  return (
    <article className="border border-ink/10 bg-white/52 p-6 shadow-hairline backdrop-blur">
      <h3 className="text-2xl text-ink">{title}</h3>
      <div className="relative mt-10 space-y-3">
        <motion.div
          aria-hidden="true"
          className="absolute bottom-0 left-3 top-0 w-px bg-ink/18"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
        {steps.map((step, index) => (
          <div key={`${title}-${step}`} className="relative pl-10">
            <span className="absolute left-0 top-1.5 h-6 w-6 rounded-full border border-ink bg-field" />
            <p className="border border-ink/10 bg-field/70 p-4 text-sm text-graphite">
              {index === steps.length - 1 ? <strong className="text-ink">{step}</strong> : step}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
