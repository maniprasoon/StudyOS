import { motion } from "motion/react";

export function FocusPulse() {
  return (
    <div className="fixed top-8 right-8 flex items-center gap-3 z-50">
      <motion.div
        className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)]"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [1, 0.7, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <span className="text-cyan-300/80 text-sm tracking-wide">System Active</span>
    </div>
  );
}
