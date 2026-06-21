import { motion } from "motion/react";
import { Play, Pause, RotateCcw, Clock } from "lucide-react";
import { useState, useEffect } from "react";

export function FocusSessionButton() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessionType, setSessionType] = useState<25 | 50>(25);

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((timeLeft) => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Play a sound or show a notification here ideally
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(sessionType * 60);
  };

  const setDuration = (mins: 25 | 50) => {
    setSessionType(mins);
    setIsActive(false);
    setTimeLeft(mins * 60);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="absolute right-8 bottom-8 z-10 flex gap-3">
      <motion.button
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={toggleTimer}
        className="px-6 py-3 bg-white rounded-xl shadow-lg flex items-center gap-3 hover:shadow-xl transition-shadow"
      >
        {isActive ? <Pause className="w-5 h-5 text-purple-600" /> : <Play className="w-5 h-5 text-purple-600" />}
        <div className="text-left">
          <div className="text-sm font-semibold text-gray-900 font-mono text-xl">{formatTime(timeLeft)}</div>
          <div className="text-xs text-gray-500">{isActive ? "Focusing..." : "Start Focus"}</div>
        </div>
      </motion.button>

      {isActive && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={resetTimer}
          className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center hover:bg-red-50 text-red-500 transition-all"
        >
          <RotateCcw className="w-5 h-5" />
        </motion.button>
      )}

      {!isActive && sessionType === 25 && (
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setDuration(50)}
          className="px-4 py-3 bg-white/80 rounded-xl shadow-md flex items-center gap-2 hover:bg-white hover:shadow-lg transition-all"
        >
          <Clock className="w-4 h-4 text-purple-600" />
          <span className="text-sm text-gray-700">50 min</span>
        </motion.button>
      )}

      {!isActive && sessionType === 50 && (
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setDuration(25)}
          className="px-4 py-3 bg-white/80 rounded-xl shadow-md flex items-center gap-2 hover:bg-white hover:shadow-lg transition-all"
        >
          <Clock className="w-4 h-4 text-purple-600" />
          <span className="text-sm text-gray-700">25 min</span>
        </motion.button>
      )}
    </div>
  );
}
