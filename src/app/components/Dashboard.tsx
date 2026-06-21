import { motion } from "motion/react";
import { Brain, BookOpen, Target, TrendingUp, Clock, Award } from "lucide-react";

interface DashboardProps {
  userName: string;
}

export function Dashboard({ userName }: DashboardProps) {
  const stats = [
    { icon: Clock, label: "Study Time Today", value: "2h 45m", color: "text-blue-400" },
    { icon: Target, label: "Focus Score", value: "87%", color: "text-purple-400" },
    { icon: TrendingUp, label: "Weekly Progress", value: "+12%", color: "text-cyan-400" },
    { icon: Award, label: "Streak", value: "7 days", color: "text-emerald-400" },
  ];

  const subjects = [
    { name: "Mathematics", progress: 75, color: "bg-blue-500" },
    { name: "Physics", progress: 60, color: "bg-purple-500" },
    { name: "Chemistry", progress: 85, color: "bg-cyan-500" },
    { name: "Biology", progress: 45, color: "bg-emerald-500" },
  ];

  return (
    <div className="relative size-full overflow-auto bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <motion.h1
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl mb-2 bg-gradient-to-r from-blue-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent"
            >
              Welcome back, {userName}
            </motion.h1>
            <motion.p
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-blue-200/60"
            >
              Your cognitive performance is optimized and ready
            </motion.p>
          </div>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="flex items-center gap-3 backdrop-blur-xl bg-white/5 rounded-2xl px-6 py-3 border border-white/10"
          >
            <Brain className="w-6 h-6 text-cyan-400" />
            <div>
              <div className="text-xs text-blue-200/60">Neural Score</div>
              <div className="text-xl text-cyan-300">94/100</div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="backdrop-blur-xl bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="text-2xl mb-1 text-white">{stat.value}</div>
                <div className="text-sm text-blue-200/60">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Subject Progress */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="backdrop-blur-xl bg-white/5 rounded-2xl p-8 border border-white/10 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl text-white">Subject Mastery</h2>
          </div>

          <div className="space-y-6">
            {subjects.map((subject, index) => (
              <motion.div
                key={subject.name}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-blue-100">{subject.name}</span>
                  <span className="text-cyan-300">{subject.progress}%</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${subject.progress}%` }}
                    transition={{ delay: 1.2 + index * 0.1, duration: 1, ease: "easeOut" }}
                    className={`h-full ${subject.color} shadow-[0_0_10px_currentColor]`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <button className="backdrop-blur-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-6 border border-blue-400/30 hover:border-blue-400/60 transition-all duration-300 text-left group">
            <div className="text-xl mb-2 text-white group-hover:text-cyan-300 transition-colors">
              Start Study Session
            </div>
            <div className="text-sm text-blue-200/60">Begin focused learning</div>
          </button>

          <button className="backdrop-blur-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border border-purple-400/30 hover:border-purple-400/60 transition-all duration-300 text-left group">
            <div className="text-xl mb-2 text-white group-hover:text-purple-300 transition-colors">
              Review Flashcards
            </div>
            <div className="text-sm text-purple-200/60">Reinforce memory</div>
          </button>

          <button className="backdrop-blur-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl p-6 border border-emerald-400/30 hover:border-emerald-400/60 transition-all duration-300 text-left group">
            <div className="text-xl mb-2 text-white group-hover:text-emerald-300 transition-colors">
              Take Practice Test
            </div>
            <div className="text-sm text-emerald-200/60">Assess your knowledge</div>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
