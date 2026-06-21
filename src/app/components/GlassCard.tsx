import { motion } from "motion/react";

interface GlassCardProps {
  children: React.ReactNode;
}

export function GlassCard({ children }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative backdrop-blur-xl bg-white/5 rounded-3xl p-10 shadow-2xl border border-white/10 max-w-md w-full"
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10 pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
