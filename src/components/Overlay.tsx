"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  progress: MotionValue<number>;
}

export const Overlay = ({ progress }: OverlayProps) => {
  // Section 1: 0% to 20%
  const opacity1 = useTransform(progress, [0, 0.15, 0.25], [1, 1, 0]);
  const y1 = useTransform(progress, [0, 0.25], [0, -100]);

  // Section 2: 30% to 50%
  const opacity2 = useTransform(progress, [0.25, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(progress, [0.25, 0.55], [100, -100]);

  // Section 3: 60% to 80%
  const opacity3 = useTransform(progress, [0.55, 0.65, 0.75, 0.85], [0, 1, 1, 0]);
  const y3 = useTransform(progress, [0.55, 0.85], [100, -100]);

  // Section 4 (CTA): 85% to 100%
  const opacity4 = useTransform(progress, [0.85, 0.95, 1], [0, 1, 1]);
  const y4 = useTransform(progress, [0.85, 1], [50, 0]);

  return (
    <div className="absolute inset-0 w-full h-full text-foreground max-w-7xl mx-auto px-6">
      {/* Section 1 */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center text-center"
        style={{ opacity: opacity1, y: y1 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 drop-shadow-lg">
          Sagar Mhangade.
        </h1>
        <p className="text-xl md:text-3xl font-light text-foreground/80 drop-shadow-md">
          Business Analyst.
        </p>
      </motion.div>

      {/* Section 2 */}
      <motion.div
        className="absolute inset-0 flex flex-col items-start justify-center"
        style={{ opacity: opacity2, y: y2 }}
      >
        <h2 className="text-4xl md:text-6xl font-semibold max-w-2xl drop-shadow-lg leading-tight">
          I optimize <span className="italic text-foreground/70">business processes</span> for impact.
        </h2>
      </motion.div>

      {/* Section 3 */}
      <motion.div
        className="absolute inset-0 flex flex-col items-end justify-center text-right"
        style={{ opacity: opacity3, y: y3 }}
      >
        <h2 className="text-4xl md:text-6xl font-semibold max-w-2xl drop-shadow-lg leading-tight">
          Bridging the gap between <br />
          <span className="text-blue-400 font-bold">business</span> and <span className="text-emerald-400 font-bold">technology</span>.
        </h2>
      </motion.div>

      {/* Section 4 */}
      <motion.div
        className="absolute inset-x-0 bottom-32 flex flex-col items-center justify-center text-center"
        style={{ opacity: opacity4, y: y4 }}
      >
        <p className="text-lg md:text-2xl font-light text-foreground/80 mb-6 drop-shadow-md">
          Keep scrolling to explore my work
        </p>
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-1 px-px h-16 bg-gradient-to-b from-foreground/50 to-transparent"
        />
      </motion.div>
    </div>
  );
};
