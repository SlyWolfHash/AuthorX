"use client";

import { motion } from "framer-motion";

type BrushLinesProps = {
  className?: string;
  variant?: "hero" | "map";
};

const travelingPaths = [
  "M10 58 C 146 18, 232 84, 372 42 C 508 2, 632 76, 790 28",
  "M64 102 C 204 58, 312 128, 458 86 C 604 44, 714 112, 884 68",
  "M18 76 C 164 122, 292 26, 438 74 C 574 118, 706 34, 868 92",
];

export function BrushLines({ className = "", variant = "hero" }: BrushLinesProps) {
  const paths =
    variant === "hero"
      ? [
          "M36 196 C 188 98, 326 164, 492 122 C 672 76, 782 178, 944 98",
          "M82 286 C 226 214, 358 292, 512 238 C 654 188, 792 258, 1012 186",
          "M104 404 C 286 342, 408 438, 562 376 C 714 314, 818 382, 1036 302",
          "M62 486 C 214 438, 356 500, 498 456 C 642 412, 754 478, 948 418",
          "M218 554 C 370 494, 516 548, 660 508 C 808 466, 900 512, 1078 446",
        ]
      : [
          "M22 96 C 178 38, 278 126, 424 78 C 564 32, 676 108, 840 58",
          "M54 186 C 190 126, 308 208, 462 160 C 606 116, 712 190, 884 134",
          "M86 286 C 220 236, 338 308, 488 260 C 630 214, 728 286, 896 226",
        ];

  return (
    <motion.svg
      aria-hidden="true"
      className={`pointer-events-none absolute text-[#d49a5b] ${className}`}
      viewBox={variant === "hero" ? "0 0 1120 650" : "0 0 920 360"}
      fill="none"
      preserveAspectRatio="none"
    >
      <defs>
        <filter id={`brush-texture-${variant}`} x="-8%" y="-40%" width="116%" height="180%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018 0.22"
            numOctaves="3"
            seed={variant === "hero" ? "17" : "23"}
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" />
        </filter>
        <linearGradient id={`brush-gradient-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f3c08a" stopOpacity="0" />
          <stop offset="18%" stopColor="#e4a76a" stopOpacity="0.68" />
          <stop offset="52%" stopColor="#c88948" stopOpacity="0.42" />
          <stop offset="84%" stopColor="#f0b879" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#f3c08a" stopOpacity="0" />
        </linearGradient>
      </defs>

      {paths.map((path, index) => (
        <motion.g
          key={path}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 + index * 0.14, duration: 0.8 }}
        >
          <motion.path
            d={path}
            stroke={`url(#brush-gradient-${variant})`}
            strokeWidth={Math.max(variant === "hero" ? 18 - index * 2 : 12 - index * 1.5, 7)}
            strokeLinecap="round"
            filter={`url(#brush-texture-${variant})`}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 + index * 0.12, duration: 1.25, ease: "easeInOut" }}
          />
          <path
            d={path}
            stroke="currentColor"
            strokeWidth={variant === "hero" ? 1.4 : 1}
            strokeLinecap="round"
            strokeDasharray="1 14"
            opacity="0.2"
          />
        </motion.g>
      ))}
    </motion.svg>
  );
}

export function TravelingBrushLines() {
  const lanes = [
    { top: "10%", delay: 0, duration: 26, scale: 1 },
    { top: "23%", delay: 5, duration: 31, scale: 0.74 },
    { top: "39%", delay: 11, duration: 28, scale: 0.9 },
    { top: "56%", delay: 2, duration: 34, scale: 0.68 },
    { top: "72%", delay: 8, duration: 30, scale: 0.82 },
    { top: "86%", delay: 15, duration: 36, scale: 0.72 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden mix-blend-multiply"
    >
      {lanes.map((lane, laneIndex) => (
        <motion.svg
          key={lane.top}
          className="absolute -left-[70vw] h-32 w-[70vw] min-w-[680px] text-[#d49a5b]"
          style={{ top: lane.top, scale: lane.scale }}
          viewBox="0 0 920 150"
          fill="none"
          preserveAspectRatio="none"
          initial={{ x: "-10vw", opacity: 0 }}
          animate={{
            x: ["-10vw", "185vw"],
            opacity: [0, 0.24, 0.28, 0.12, 0],
          }}
          transition={{
            duration: lane.duration,
            delay: lane.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <defs>
            <filter
              id={`traveling-brush-texture-${laneIndex}`}
              x="-8%"
              y="-60%"
              width="116%"
              height="220%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.022 0.26"
                numOctaves="3"
                seed={31 + laneIndex}
                result="noise"
              />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" />
            </filter>
            <linearGradient
              id={`traveling-brush-gradient-${laneIndex}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#f3c08a" stopOpacity="0" />
              <stop offset="16%" stopColor="#eab174" stopOpacity="0.72" />
              <stop offset="48%" stopColor="#c98a49" stopOpacity="0.44" />
              <stop offset="82%" stopColor="#f4c28d" stopOpacity="0.64" />
              <stop offset="100%" stopColor="#f3c08a" stopOpacity="0" />
            </linearGradient>
          </defs>

          {travelingPaths.map((path, pathIndex) => (
            <motion.path
              key={path}
              d={path}
              stroke={`url(#traveling-brush-gradient-${laneIndex})`}
              strokeWidth={14 - pathIndex * 3}
              strokeLinecap="round"
              filter={`url(#traveling-brush-texture-${laneIndex})`}
              initial={{ pathLength: 0.2 }}
              animate={{ pathLength: [0.2, 1, 0.72] }}
              transition={{
                duration: 6 + pathIndex * 1.4,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.svg>
      ))}
    </div>
  );
}
