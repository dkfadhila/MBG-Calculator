"use client";

import { motion } from "framer-motion";

type MBGParticlesProps = {
  burstKey: number;
};

export function MBGParticles({ burstKey }: MBGParticlesProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 18 }).map((_, index) => {
        const angle = (Math.PI * 2 * index) / 18;
        const radius = 60 + (index % 5) * 14;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const size = 6 + (index % 4) * 2;
        const delay = (index % 6) * 0.03;

        return (
          <motion.span
            key={`${burstKey}-${index}`}
            initial={{ opacity: 0.85, scale: 0.8, x: 0, y: 0 }}
            animate={{ opacity: 0, scale: 0.2, x, y }}
            transition={{ duration: 0.85, delay, ease: "easeOut" }}
            className="absolute left-1/2 top-1/2 rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400"
            style={{ width: size, height: size }}
          />
        );
      })}
    </div>
  );
}
