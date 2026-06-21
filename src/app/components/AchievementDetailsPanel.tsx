import { motion, AnimatePresence } from "motion/react";
import { X, Trophy, TrendingUp } from "lucide-react";

interface AchievementDetailsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  achievement: {
    title: string;
    description: string;
    progress: number;
    total: number;
    earnedDate?: string;
    nextTier?: string;
    icon: any;
    color: string;
  } | null;
}

export function AchievementDetailsPanel({ isOpen, onClose, achievement }: AchievementDetailsPanelProps) {
  if (!isOpen || !achievement) return null;

  const Icon = achievement.icon;
  const isUnlocked = achievement.progress >= achievement.total;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-end">
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: "spring", damping: 25 }}
          className="w-96 h-full bg-white shadow-2xl p-8 overflow-y-auto"
        >
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-2xl">Achievement Details</h2>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className={`w-32 h-32 bg-gradient-to-br ${achievement.color} rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl ${
                !isUnlocked ? "opacity-50 grayscale" : ""
              }`}
            >
              <Icon className="w-16 h-16 text-white" />
            </motion.div>
            <h3 className="text-xl mb-2">{achievement.title}</h3>
            <p className="text-sm text-gray-600">{achievement.description}</p>
          </div>

          <div className="space-y-6">
            {/* Progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Progress</span>
                <span className="text-sm">
                  {achievement.progress} / {achievement.total}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className={`h-3 bg-gradient-to-r ${achievement.color} rounded-full`}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {achievement.total - achievement.progress} more to unlock
              </p>
            </div>

            {/* Earned Date */}
            {isUnlocked && achievement.earnedDate && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-green-700 mb-1">
                  <Trophy className="w-4 h-4" />
                  <span className="text-sm">Unlocked!</span>
                </div>
                <p className="text-xs text-green-600">Earned on {achievement.earnedDate}</p>
              </div>
            )}

            {/* Next Tier */}
            {achievement.nextTier && (
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-purple-700 mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">Next Tier</span>
                </div>
                <p className="text-xs text-purple-600">{achievement.nextTier}</p>
              </div>
            )}

            {/* Requirements */}
            <div>
              <h4 className="text-sm mb-3">How to Earn</h4>
              <ul className="space-y-2">
                {achievement.description.split(". ").map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 flex-shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
