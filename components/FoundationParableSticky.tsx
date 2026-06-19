"use client";

import { useRef } from "react";
import {
  motion,
  type MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { foundationParable } from "@/data/divineOrigin";

function useLineDraw(progress: MotionValue<number>, input: [number, number]) {
  return useTransform(progress, input, [1, 0]);
}

function CityDiagram({ progress }: { progress: MotionValue<number> }) {
  const settlementOpacity = useTransform(progress, [0, 0.12, 0.48], [1, 1, 0.35]);
  const ghostOpacity = useTransform(progress, [0.08, 0.16, 0.28], [0, 0.35, 0]);
  const labelOpacity = useTransform(progress, [0.1, 0.16, 0.24], [0, 1, 0]);
  const crossSectionOpacity = useTransform(progress, [0.2, 0.28, 0.42], [0, 1, 0.18]);
  const towerOpacity = useTransform(progress, [0, 0.38, 0.48, 0.76, 0.88, 1], [0.1, 0.1, 1, 1, 0.35, 0.08]);
  const roadsOpacity = useTransform(progress, [0.38, 0.5, 0.9], [0, 1, 0.2]);
  const foundationOpacity = useTransform(progress, [0, 0.12, 0.68, 0.86, 1], [0.35, 0.45, 0.62, 0.88, 1]);
  const foundationHighlight = useTransform(progress, [0.72, 0.9, 1], [0, 0.62, 1]);
  const foundationDepth = useTransform(progress, [0, 0.28, 0.42], [0.2, 0.72, 1]);
  const pillarDash = useLineDraw(progress, [0.22, 0.38]);
  const towerDash = useLineDraw(progress, [0.36, 0.5]);
  const roadDash = useLineDraw(progress, [0.4, 0.52]);
  const archDash = useLineDraw(progress, [0.62, 0.75]);
  const crackDash = useLineDraw(progress, [0.52, 0.64]);
  const cracksOpacity = useTransform(progress, [0.5, 0.58, 0.72], [0, 1, 0.2]);
  const outsideRotateLeft = useTransform(progress, [0.5, 0.62], [0, -4]);
  const outsideRotateRight = useTransform(progress, [0.5, 0.62], [0, 4]);
  const quakeX = useTransform(progress, [0.52, 0.56, 0.6, 0.64], [0, -3, 3, 0]);
  const lanternOpacity = useTransform(progress, [0.6, 0.7, 0.82], [0, 0.55, 0.15]);
  const lanternX = useTransform(progress, [0.6, 0.78], [270, 640]);
  const finalGlowOpacity = useTransform(progress, [0.86, 1], [0, 0.42]);
  const cameraY = useTransform(progress, [0, 0.24, 0.34, 0.5, 0.64, 0.78, 1], [0, 0, -72, 0, 0, -96, -70]);
  const cameraScale = useTransform(progress, [0, 0.28, 0.5, 0.72, 1], [1, 1.04, 1, 1.08, 1.04]);

  const foundationLines = [
    "M230 336 H670",
    "M258 336 V500 H642 V336",
    "M306 336 V490",
    "M372 336 V490",
    "M438 336 V490",
    "M504 336 V490",
    "M570 336 V490",
    "M258 396 H642",
  ];

  const deepPillars = ["M306 336 V548", "M438 336 V568", "M570 336 V548"];
  const arches = [
    "M274 500 C316 456, 358 456, 400 500",
    "M408 500 C450 456, 492 456, 534 500",
    "M542 500 C584 456, 626 456, 668 500",
    "M286 440 H626",
    "M322 470 H590",
  ];

  return (
    <div className="w-full overflow-hidden border border-ink/10 bg-white/50 p-4 shadow-soft-depth backdrop-blur md:p-6">
      <svg
        aria-hidden="true"
        className="h-[430px] w-full text-ink md:h-[610px]"
        viewBox="0 0 900 640"
        fill="none"
      >
        <defs>
          <radialGradient id="sticky-lantern" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#b9a78d" stopOpacity="0.38" />
            <stop offset="65%" stopColor="#b9a78d" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#b9a78d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sticky-foundation-glow" x1="0" x2="1">
            <stop offset="0%" stopColor="#b9a78d" stopOpacity="0" />
            <stop offset="50%" stopColor="#b9a78d" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#b9a78d" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d="M52 336 H848" stroke="currentColor" strokeOpacity="0.14" />
        <path d="M104 396 H798" stroke="currentColor" strokeOpacity="0.05" strokeDasharray="2 14" />
        <path d="M104 500 H798" stroke="currentColor" strokeOpacity="0.05" strokeDasharray="2 14" />

        <motion.g style={{ y: cameraY, scale: cameraScale, transformOrigin: "450px 336px" }}>
          <motion.g id="settlement" style={{ opacity: settlementOpacity }}>
            <path d="M52 132 C122 92, 184 122, 248 94 C336 56, 412 98, 500 72 C622 36, 730 80, 856 46" stroke="currentColor" strokeOpacity="0.2" />
            <path d="M260 336 V288 H308 V336" stroke="currentColor" strokeOpacity="0.34" />
            <path d="M334 336 V300 H382 V336" stroke="currentColor" strokeOpacity="0.34" />
            <path d="M412 336 V280 H470 V336" stroke="currentColor" strokeOpacity="0.34" />
            <path d="M510 336 V306 H558 V336" stroke="currentColor" strokeOpacity="0.34" />
            <circle cx="388" cy="336" r="5" fill="#b9a78d" fillOpacity="0.55" />
          </motion.g>

          <motion.g id="ghostTowers" style={{ opacity: ghostOpacity }}>
            <path d="M230 336 V220 H336 V336" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="6 8" />
            <path d="M384 336 V170 H496 V336" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="6 8" />
            <path d="M542 336 V212 H638 V336" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="6 8" />
            <path d="M220 366 H660" stroke="currentColor" strokeOpacity="0.26" strokeDasharray="5 10" />
          </motion.g>

          <motion.g id="labels" style={{ opacity: labelOpacity }}>
            <text x="224" y="202" className="fill-muted text-[17px] tracking-[0.22em]">PALACE?</text>
            <text x="392" y="150" className="fill-muted text-[17px] tracking-[0.22em]">TOWERS?</text>
            <text x="548" y="196" className="fill-muted text-[17px] tracking-[0.22em]">ROADS?</text>
          </motion.g>

          <motion.g id="roads" style={{ opacity: roadsOpacity }}>
            {["M210 366 H680", "M236 394 H650", "M272 424 H616", "M232 452 H340 V486 H232 Z"].map((path) => (
              <motion.path key={path} d={path} stroke="currentColor" strokeOpacity="0.3" strokeDasharray="1" pathLength={1} style={{ strokeDashoffset: roadDash }} />
            ))}
          </motion.g>

          <motion.g id="outsideBuildings">
            <motion.g style={{ opacity: cracksOpacity, rotate: outsideRotateLeft, transformOrigin: "116px 336px" }}>
              <path d="M58 336 V250 H120 V336" stroke="currentColor" strokeOpacity="0.25" />
              <path d="M136 336 V286 H184 V336" stroke="currentColor" strokeOpacity="0.22" />
              <path d="M42 336 H196" stroke="currentColor" strokeOpacity="0.18" />
            </motion.g>
            <motion.g style={{ opacity: cracksOpacity, rotate: outsideRotateRight, transformOrigin: "790px 336px" }}>
              <path d="M712 336 V244 H780 V336" stroke="currentColor" strokeOpacity="0.25" />
              <path d="M800 336 V286 H846 V336" stroke="currentColor" strokeOpacity="0.22" />
              <path d="M700 336 H860" stroke="currentColor" strokeOpacity="0.18" />
            </motion.g>
          </motion.g>

          <motion.g id="towers" style={{ x: quakeX, opacity: towerOpacity }}>
            {[
              "M236 336 V206 H306 V336",
              "M334 336 V148 H424 V336",
              "M454 336 V196 H538 V336",
              "M566 336 V236 H638 V336",
              "M254 238 H288",
              "M354 184 H404",
              "M476 226 H516",
              "M584 262 H622",
            ].map((path) => (
              <motion.path
                key={path}
                d={path}
                stroke="currentColor"
                strokeOpacity="0.44"
                strokeWidth="1.15"
                strokeDasharray="1"
                pathLength={1}
                style={{ strokeDashoffset: towerDash }}
              />
            ))}
          </motion.g>

          <motion.g id="cracks" style={{ opacity: cracksOpacity }}>
            {[
              "M96 336 L110 364 L92 392 L126 430",
              "M166 336 L150 372 L178 400 L156 440",
              "M742 336 L760 368 L732 398 L772 440",
              "M826 336 L812 360 L840 390 L806 432",
            ].map((path) => (
              <motion.path
                key={path}
                d={path}
                stroke="currentColor"
                strokeOpacity="0.38"
                strokeWidth="1.25"
                strokeDasharray="1"
                pathLength={1}
                style={{ strokeDashoffset: crackDash }}
              />
            ))}
          </motion.g>

          <motion.g id="foundation" style={{ opacity: foundationOpacity }}>
            {foundationLines.map((path) => (
              <motion.path
                key={path}
                d={path}
                stroke="#b9a78d"
                strokeOpacity="0.7"
                strokeWidth="1.8"
                strokeLinecap="round"
                pathLength={foundationDepth}
              />
            ))}
          </motion.g>

          <motion.g id="deepPillars" style={{ opacity: crossSectionOpacity }}>
            <path d="M214 336 H688" stroke="currentColor" strokeOpacity="0.16" />
            <text x="226" y="320" className="fill-muted text-[13px] tracking-[0.22em]">GROUND LEVEL</text>
            {deepPillars.map((path) => (
              <motion.path
                key={path}
                d={path}
                stroke="#b9a78d"
                strokeOpacity="0.76"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="1"
                pathLength={1}
                style={{ strokeDashoffset: pillarDash }}
              />
            ))}
          </motion.g>

          <motion.g id="lanternGlow" style={{ opacity: lanternOpacity }}>
            <motion.circle cx={lanternX} cy="480" r="128" fill="url(#sticky-lantern)" />
          </motion.g>

          <motion.g id="arches" style={{ opacity: foundationHighlight }}>
            {arches.map((path) => (
              <motion.path
                key={path}
                d={path}
                stroke="#b9a78d"
                strokeOpacity="0.78"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeDasharray="1"
                pathLength={1}
                style={{ strokeDashoffset: archDash }}
              />
            ))}
          </motion.g>

          <motion.g id="finalFoundationGlow" style={{ opacity: finalGlowOpacity }}>
            <path d="M224 528 H684" stroke="url(#sticky-foundation-glow)" strokeWidth="38" strokeLinecap="round" />
          </motion.g>
        </motion.g>
      </svg>

      <div className="mt-4 grid gap-2 border-t border-ink/10 pt-4 text-xs uppercase tracking-[0.22em] text-muted sm:grid-cols-3">
        <span>one city</span>
        <span className="sm:text-center">one timeline</span>
        <span className="sm:text-right">foundation remains</span>
      </div>
    </div>
  );
}

export function FoundationParableSticky() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <>
      <section
        ref={sectionRef}
        className="section-shell relative min-h-[800vh] pt-32 md:pt-40"
      >
        <div className="mb-16 max-w-4xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.36em] text-muted">
            Opening Parable
          </p>
          <div className="thin-rule mb-10 w-full" />
          <h1 className="font-display text-[clamp(3.2rem,8vw,8rem)] leading-none text-ink">
            {foundationParable.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="relative z-10 space-y-[35vh]">
            {foundationParable.fragments.map((fragment, index) => (
              <motion.section
                key={fragment.join("-")}
                className="flex min-h-screen items-center border-l border-ink/14 px-8 pl-6 lg:px-16"
                initial={{ opacity: 0.24, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.48 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="max-w-2xl">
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
                </div>
              </motion.section>
            ))}
          </div>

          <div className="relative hidden h-full lg:block">
            <div className="sticky top-[72px] flex h-[calc(100vh-72px)] items-center justify-center">
              <CityDiagram progress={scrollYProgress} />
            </div>
          </div>
        </div>
      </section>

      <motion.div
        className="section-shell border-t border-ink/12 py-20 md:py-28"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.55 }}
        transition={{ duration: 0.75 }}
      >
        <p className="mx-auto max-w-4xl text-center font-display text-3xl leading-tight text-ink md:text-6xl">
          {foundationParable.transition}
        </p>
      </motion.div>
    </>
  );
}
