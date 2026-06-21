import { motion } from "motion/react";
import { useState } from "react";

interface FloatingFormulaProps {
  formula: string;
  initialX: number;
  initialY: number;
  delay: number;
  duration: number;
}

export function FloatingFormula({ formula, initialX, initialY, delay, duration }: FloatingFormulaProps) {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [rippleId, setRippleId] = useState(0);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newRipple = { id: rippleId, x, y };
    setRipples((prev) => [...prev, newRipple]);
    setRippleId((prev) => prev + 1);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX, y: initialY }}
      animate={{
        opacity: [0.3, 0.6, 0.3],
        x: [initialX, initialX + Math.random() * 100 - 50],
        y: [initialY, initialY + Math.random() * 100 - 50],
        rotateZ: [0, Math.random() * 10 - 5],
      }}
      transition={{
        duration: duration,
        delay: delay,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
      onClick={handleClick}
      className="absolute cursor-pointer select-none"
      style={{
        left: `${initialX}%`,
        top: `${initialY}%`,
      }}
    >
      <div className="relative">
        <motion.div
          className="text-blue-400/40 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)] transition-all duration-300 hover:text-blue-300/60 hover:drop-shadow-[0_0_15px_rgba(59,130,246,0.7)]"
          dangerouslySetInnerHTML={{ __html: formula }}
        />

        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            className="absolute pointer-events-none rounded-full border-2 border-cyan-400/60"
            style={{
              left: ripple.x,
              top: ripple.y,
            }}
            initial={{ width: 0, height: 0, opacity: 1 }}
            animate={{
              width: 200,
              height: 200,
              opacity: 0,
              x: -100,
              y: -100,
            }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        ))}
      </div>
    </motion.div>
  );
}
