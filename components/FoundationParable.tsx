"use client";

import { useRef } from "react";
import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { foundationParable } from "@/data/divineOrigin";

const foundationPaths = [
  "M214 334 H688",
  "M246 334 V496 H650 V334",
  "M292 334 V488",
  "M360 334 V488",
  "M428 334 V488",
  "M496 334 V488",
  "M564 334 V488",
  "M246 398 H650",
  "M276 488 C312 452, 350 452, 386 488",
  "M404 488 C440 452, 478 452, 514 488",
  "M532 488 C568 452, 606 452, 642 488",
];

const earlyStructures = [
  "M258 334 V282 H304 V334",
  "M330 334 V294 H378 V334",
  "M410 334 V276 H470 V334",
  "M510 334 V300 H558 V334",
];

const ghostStructures = [
  "M230 334 V224 H336 V334",
  "M382 334 V178 H488 V334",
  "M534 334 V208 H634 V334",
  "M206 358 H660",
  "M226 382 H636",
  "M250 250 H318",
  "M408 216 H466",
  "M558 242 H618",
];

const cityStructures = [
  "M236 334 V206 H304 V334",
  "M330 334 V148 H420 V334",
  "M450 334 V196 H534 V334",
  "M562 334 V236 H634 V334",
  "M206 334 H664",
  "M230 364 H648",
  "M260 392 H616",
  "M254 238 H288",
  "M350 184 H402",
  "M472 226 H514",
  "M578 262 H620",
  "M226 418 H330 V462 H226 Z",
];

const hiddenInfrastructure = [
  "M236 520 H660",
  "M258 520 C304 468, 350 468, 396 520",
  "M400 520 C446 468, 492 468, 538 520",
  "M542 520 C588 468, 634 468, 680 520",
  "M272 398 C316 370, 362 370, 406 398",
  "M416 398 C460 370, 506 370, 550 398",
  "M290 438 H620",
  "M318 466 H592",
];

const surroundingCities = [
  "M54 334 V250 H118 V334",
  "M132 334 V286 H180 V334",
  "M710 334 V244 H778 V334",
  "M796 334 V286 H844 V334",
  "M38 334 H190",
  "M700 334 H862",
];

const crackPaths = [
  "M94 334 L108 360 L92 386 L122 420",
  "M164 334 L150 370 L176 398 L156 438",
  "M742 334 L758 366 L732 394 L770 438",
  "M824 334 L812 358 L838 388 L806 430",
];

function EvolvingCityDrawing({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const coastline = useTransform(progress, [0.01, 0.09], [0, 1]);
  const firstFoundation = useTransform(progress, [0.03, 0.17], [0, 0.38]);
  const fullFoundation = useTransform(progress, [0.03, 0.17, 0.74], [0, 0.38, 1]);
  const foundationOpacity = useTransform(progress, [0.02, 0.88, 0.98], [0.45, 0.72, 1]);
  const earlyOpacity = useTransform(progress, [0.03, 0.12, 0.42], [0, 1, 0.25]);
  const labelsOpacity = useTransform(progress, [0.13, 0.2, 0.31], [0, 1, 0]);
  const ghostOpacity = useTransform(progress, [0.14, 0.2, 0.29, 0.34], [0, 0.75, 0.38, 0]);
  const deepPillars = useTransform(progress, [0.22, 0.36], [0, 1]);
  const crossSectionOpacity = useTransform(progress, [0.2, 0.28, 0.42], [0, 0.82, 0.2]);
  const cityGrowth = useTransform(progress, [0.36, 0.51], [0, 1]);
  const cityOpacity = useTransform(progress, [0.34, 0.52, 0.76, 0.96], [0, 1, 0.9, 0.12]);
  const quakeX = useTransform(progress, [0.52, 0.55, 0.58, 0.61], [0, -5, 5, 0]);
  const quakeRotate = useTransform(progress, [0.52, 0.55, 0.58, 0.61], [0, -0.35, 0.35, 0]);
  const outerCityOpacity = useTransform(progress, [0.48, 0.54, 0.66], [0, 0.55, 0.14]);
  const cracks = useTransform(progress, [0.52, 0.64], [0, 1]);
  const hiddenReveal = useTransform(progress, [0.62, 0.76], [0, 1]);
  const lanternX = useTransform(progress, [0.62, 0.76], [248, 620]);
  const cameraY = useTransform(
    progress,
    [0, 0.22, 0.34, 0.5, 0.62, 0.74, 0.86, 1],
    [0, 0, -86, 0, 0, -118, -88, -44],
  );
  const cameraScale = useTransform(
    progress,
    [0, 0.22, 0.34, 0.5, 0.62, 0.74, 0.86, 1],
    [1, 1, 1.08, 1, 1, 1.1, 1.06, 1.03],
  );
  const towerLayerOpacity = useTransform(progress, [0.7, 0.84, 0.98], [1, 0.45, 0.08]);
  const foundationFocusOpacity = useTransform(progress, [0.72, 0.86, 0.98], [0.35, 0.82, 1]);
  const focusGuideOpacity = useTransform(progress, [0.72, 0.8, 0.9], [0, 0.46, 0]);

  return (
    <div className="sticky top-24 overflow-hidden border border-ink/10 bg-white/48 p-4 shadow-soft-depth backdrop-blur md:p-6">
      <svg
        aria-hidden="true"
        className="h-[430px] w-full text-ink md:h-[600px]"
        viewBox="0 0 900 620"
        fill="none"
      >
        <defs>
          <filter id="parable-line-texture" x="-8%" y="-12%" width="116%" height="130%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.033 0.16"
              numOctaves="2"
              seed="77"
              result="noise"
            />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" />
          </filter>
          <radialGradient id="lantern-reveal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#b9a78d" stopOpacity="0.32" />
            <stop offset="62%" stopColor="#b9a78d" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#b9a78d" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path d="M42 334 H858" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
        <path d="M92 398 H820" stroke="currentColor" strokeOpacity="0.055" strokeWidth="1" strokeDasharray="2 14" />
        <path d="M92 468 H820" stroke="currentColor" strokeOpacity="0.055" strokeWidth="1" strokeDasharray="2 14" />
        <path d="M450 98 V560" stroke="currentColor" strokeOpacity="0.055" strokeWidth="1" strokeDasharray="4 18" />

        <motion.g style={{ y: cameraY, scale: cameraScale, transformOrigin: "450px 334px" }}>
          <motion.path
            d="M30 116 C96 84, 150 112, 204 92 C280 64, 344 98, 410 78 C490 54, 568 90, 650 70 C734 50, 794 74, 870 48"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1.2"
            pathLength={coastline}
          />

          <motion.g style={{ opacity: earlyOpacity }}>
            {earlyStructures.map((path) => (
              <path key={path} d={path} stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.1" />
            ))}
            <circle cx="374" cy="334" r="5" fill="#b9a78d" fillOpacity="0.55" />
          </motion.g>

          <motion.g style={{ opacity: labelsOpacity }}>
            <text x="220" y="190" className="fill-muted text-[18px] tracking-[0.2em]">
              PALACE?
            </text>
            <text x="392" y="142" className="fill-muted text-[18px] tracking-[0.2em]">
              TOWERS?
            </text>
            <text x="560" y="184" className="fill-muted text-[18px] tracking-[0.2em]">
              ROADS?
            </text>
          </motion.g>

          <motion.g style={{ opacity: ghostOpacity }}>
            {ghostStructures.map((path) => (
              <path key={path} d={path} stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="5 8" />
            ))}
          </motion.g>

          <motion.g style={{ opacity: crossSectionOpacity }}>
            <path d="M214 334 H688" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
            <text x="226" y="320" className="fill-muted text-[13px] tracking-[0.22em]">
              GROUND LEVEL
            </text>
            {["M312 334 V548", "M404 334 V568", "M496 334 V548", "M588 334 V560"].map((path) => (
              <motion.path
                key={path}
                d={path}
                stroke="#b9a78d"
                strokeOpacity="0.72"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={deepPillars}
              />
            ))}
          </motion.g>

          <motion.g style={{ opacity: outerCityOpacity }}>
            {surroundingCities.map((path) => (
              <path key={path} d={path} stroke="currentColor" strokeOpacity="0.26" strokeWidth="1" />
            ))}
          </motion.g>

          <motion.g style={{ x: quakeX, rotate: quakeRotate, transformOrigin: "450px 334px", opacity: towerLayerOpacity }}>
            <motion.g style={{ opacity: cityOpacity }}>
              {cityStructures.map((path) => (
                <motion.path
                  key={path}
                  d={path}
                  stroke="currentColor"
                  strokeOpacity="0.42"
                  strokeWidth="1.15"
                  pathLength={cityGrowth}
                />
              ))}
            </motion.g>
          </motion.g>

          <motion.g style={{ opacity: outerCityOpacity }}>
            {crackPaths.map((path) => (
              <motion.path
                key={path}
                d={path}
                stroke="currentColor"
                strokeOpacity="0.36"
                strokeWidth="1.3"
                pathLength={cracks}
              />
            ))}
            <motion.path
              d="M710 244 L744 334 M844 286 L810 334 M54 250 L98 334"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1"
              pathLength={cracks}
            />
          </motion.g>

          <motion.g filter="url(#parable-line-texture)" style={{ opacity: foundationOpacity }}>
            {foundationPaths.map((path) => (
              <motion.path
                key={path}
                d={path}
                stroke="#b9a78d"
                strokeOpacity="0.72"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={firstFoundation}
              />
            ))}
            {foundationPaths.map((path) => (
              <motion.path
                key={`${path}-full`}
                d={path}
                stroke="#b9a78d"
                strokeOpacity="0.42"
                strokeWidth="1.4"
                strokeLinecap="round"
                pathLength={fullFoundation}
              />
            ))}
          </motion.g>

          <motion.g style={{ opacity: hiddenReveal }}>
            <motion.circle cx={lanternX} cy="474" r="120" fill="url(#lantern-reveal)" />
            {hiddenInfrastructure.map((path, index) => (
              <motion.path
                key={path}
                d={path}
                stroke="#b9a78d"
                strokeOpacity={index < 3 ? "0.65" : "0.42"}
                strokeWidth={index < 3 ? "1.9" : "1.2"}
                strokeLinecap="round"
                pathLength={hiddenReveal}
              />
            ))}
          </motion.g>

          <motion.g style={{ opacity: focusGuideOpacity }}>
            <path d="M450 178 V514" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="4 12" />
            <path d="M430 474 L450 514 L470 474" stroke="#b9a78d" strokeOpacity="0.42" strokeWidth="1.3" />
            <text x="472" y="502" className="fill-muted text-[13px] tracking-[0.22em]">
              LOAD PATH
            </text>
          </motion.g>

          <motion.g style={{ opacity: foundationFocusOpacity }}>
            {foundationPaths.concat(hiddenInfrastructure).map((path) => (
              <path
                key={`highlight-${path}`}
                d={path}
                stroke="#b9a78d"
                strokeOpacity="0.72"
                strokeWidth="1.65"
                strokeLinecap="round"
              />
            ))}
          </motion.g>
        </motion.g>
      </svg>

      <div className="mt-4 grid gap-2 border-t border-ink/10 pt-4 text-xs uppercase tracking-[0.22em] text-muted sm:grid-cols-3">
        <span>one city</span>
        <span className="sm:text-center">one hidden system</span>
        <span className="sm:text-right">foundation as protagonist</span>
      </div>
    </div>
  );
}

export function FoundationParable() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={sectionRef} className="section-shell pt-32 md:pt-40">
      <div className="mb-16 max-w-4xl">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
          Opening Parable
        </p>
        <div className="thin-rule mb-10 w-full" />
        <h1 className="font-display text-[clamp(3.2rem,8vw,8rem)] leading-none text-ink">
          {foundationParable.title}
        </h1>
      </div>

      <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr]">
        <div className="space-y-16 pb-10 md:space-y-28">
          {foundationParable.fragments.map((fragment, index) => (
            <motion.article
              key={fragment.join("-")}
              className="min-h-[50vh] border-l border-ink/14 pl-6"
              initial={{ opacity: 0.22, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.45 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8 flex flex-wrap items-center gap-3 text-xs text-muted">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-ink/14" />
                <span className="uppercase tracking-[0.24em]">
                  {foundationParable.themes[index]}
                </span>
              </div>
              <div className="space-y-3 font-display text-3xl leading-tight text-ink md:text-5xl">
                {fragment.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="relative min-h-[760px] lg:min-h-screen">
          <EvolvingCityDrawing progress={scrollYProgress} />
        </div>
      </div>

      <motion.div
        className="border-t border-ink/12 py-20 md:py-28"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.55 }}
        transition={{ duration: 0.75 }}
      >
        <p className="mx-auto max-w-4xl text-center font-display text-3xl leading-tight text-ink md:text-6xl">
          {foundationParable.transition}
        </p>
      </motion.div>
    </section>
  );
}
