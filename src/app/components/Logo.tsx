import { motion } from "motion/react";

export function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <motion.div
      initial={{ scale: 0.92, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={className}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible" role="img" aria-label="StudyOS logo">
        <defs>
          <linearGradient id="g-s-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#06b6d4" /> {/* Cyan */}
            <stop offset="100%" stopColor="#3b82f6" /> {/* Blue */}
          </linearGradient>
          <linearGradient id="g-s-bottom" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" /> {/* Indigo */}
            <stop offset="100%" stopColor="#a855f7" /> {/* Purple */}
          </linearGradient>
          <linearGradient id="g-dot" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <filter id="f-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#8b5cf6" floodOpacity="0.2" />
          </filter>
        </defs>

        <g filter="url(#f-glow)">
          {/* Top curve of the S */}
          <path
            d="M 80 30 C 80 15, 40 15, 40 35 C 40 50, 50 55, 60 60"
            fill="none"
            stroke="url(#g-s-top)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Bottom curve of the S */}
          <path
            d="M 60 60 C 70 65, 80 70, 80 85 C 80 105, 40 105, 40 90"
            fill="none"
            stroke="url(#g-s-bottom)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Center connection dot */}
          <circle cx="60" cy="60" r="10" fill="url(#g-dot)" />
        </g>
      </svg>
    </motion.div>
  );
}
