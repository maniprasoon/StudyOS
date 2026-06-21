import { motion } from "motion/react";
import { Target, TrendingUp, CheckCircle, Clock, Plus, AlertCircle, Sparkles, CalendarClock } from "lucide-react";
import { useState } from "react";
import { AddGoalModal } from "./AddGoalModal";

export function ProgressTracker({ setActiveNav }: { setActiveNav?: (nav: string) => void }) {
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false);
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: "Complete Calculus Chapter 5",
      progress: 75,
      deadline: "May 8, 2026",
      priority: "High",
      difficulty: "Medium",
      tasks: [
        { name: "Watch lecture videos", done: true, blocked: false },
        { name: "Complete practice problems", done: true, blocked: false },
        { name: "Review examples", done: true, blocked: false },
        { name: "Take practice quiz", done: false, blocked: false },
      ],
      color: "from-purple-400 to-purple-600",
    },
    {
      id: 2,
      title: "Physics Lab Report",
      progress: 50,
      deadline: "May 6, 2026",
      priority: "High",
      difficulty: "Hard",
      tasks: [
        { name: "Collect data", done: true, blocked: false },
        { name: "Write methodology", done: true, blocked: false },
        { name: "Create graphs", done: false, blocked: true },
        { name: "Write conclusion", done: false, blocked: false },
      ],
      color: "from-blue-400 to-blue-600",
    },
    {
      id: 3,
      title: "Chemistry Project Presentation",
      progress: 30,
      deadline: "May 10, 2026",
      priority: "Medium",
      difficulty: "Easy",
      tasks: [
        { name: "Research topic", done: true, blocked: false },
        { name: "Create outline", done: false, blocked: false },
        { name: "Design slides", done: false, blocked: false },
        { name: "Practice presentation", done: false, blocked: false },
      ],
      color: "from-pink-400 to-pink-600",
    },
  ]);

  const weeklyProgress = [
    { day: "Mon", hours: 3.5, target: 4 },
    { day: "Tue", hours: 4.2, target: 4 },
    { day: "Wed", hours: 2.8, target: 4 },
    { day: "Thu", hours: 4.5, target: 4 },
    { day: "Fri", hours: 3.9, target: 4 },
    { day: "Sat", hours: 0, target: 4 },
    { day: "Sun", hours: 0, target: 4 },
  ];

  const handleAddGoal = (newGoal: any) => {
    setGoals([...goals, newGoal]);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl">Progress Tracker</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAddGoalOpen(true)}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl shadow-lg flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add New Goal
        </motion.button>
      </div>

      <AddGoalModal
        isOpen={isAddGoalOpen}
        onClose={() => setIsAddGoalOpen(false)}
        onAdd={handleAddGoal}
      />

      {/* Stats Overview */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: "Active Goals", value: "3", icon: Target, color: "from-purple-400 to-purple-600" },
          { label: "Completed This Week", value: "12", icon: CheckCircle, color: "from-emerald-400 to-emerald-600" },
          { label: "Study Hours", value: "19.4", icon: Clock, color: "from-blue-400 to-blue-600" },
          { label: "Avg Progress", value: "52%", icon: TrendingUp, color: "from-pink-400 to-pink-600" },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -3 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-3 shadow-lg`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Goals List */}
        <div className="col-span-8 space-y-4">
          <h2 className="text-xl mb-4">Current Goals</h2>
          {goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ x: 3 }}
              className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`w-14 h-14 bg-gradient-to-br ${goal.color} rounded-xl flex items-center justify-center text-white text-xl shadow-lg`}>
                    {goal.progress}%
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg">{goal.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        goal.priority === 'High' ? 'bg-red-100 text-red-700' :
                        goal.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {goal.priority}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        goal.difficulty === 'Hard' ? 'bg-purple-100 text-purple-700' :
                        goal.difficulty === 'Medium' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {goal.difficulty}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span>📅 Due: {goal.deadline}</span>
                      <span>✓ {goal.tasks.filter((t) => t.done).length}/{goal.tasks.length} tasks</span>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setActiveNav?.("study-plan")} className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-purple-600 text-white text-xs rounded-lg hover:shadow-md transition-shadow flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Generate plan
                      </button>
                      <button onClick={() => setActiveNav?.("calendar")} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-xs rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-1">
                        <CalendarClock className="w-3 h-3" />
                        Adjust schedule
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.progress}%` }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  className={`bg-gradient-to-r ${goal.color} h-3 rounded-full shadow-lg`}
                />
              </div>

              {/* Tasks */}
              <div className="space-y-2">
                {goal.tasks.map((task, taskIndex) => (
                  <motion.div
                    key={taskIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + taskIndex * 0.05 }}
                  >
                    <button
                      onClick={() => {
                        const newGoals = [...goals];
                        newGoals[index].tasks[taskIndex].done = !newGoals[index].tasks[taskIndex].done;
                        
                        // Recalculate progress
                        const total = newGoals[index].tasks.length;
                        const completed = newGoals[index].tasks.filter(t => t.done).length;
                        newGoals[index].progress = Math.round((completed / total) * 100);
                        
                        setGoals(newGoals);
                      }}
                      className={`flex items-center gap-3 p-2 rounded-lg w-full text-left transition-all hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-200 ${
                        task.blocked ? "bg-orange-50 border border-orange-200" : ""
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                          task.done ? `bg-gradient-to-br ${goal.color} border-transparent` : "border-gray-300"
                        }`}
                      >
                        {task.done && <CheckCircle className="w-4 h-4 text-white" />}
                      </div>
                      <span className={`text-sm flex-1 transition-all ${task.done ? "line-through text-gray-400" : "text-gray-700"}`}>
                        {task.name}
                      </span>
                      {task.blocked && (
                        <div className="flex items-center gap-2" onClick={e => e.stopPropagation()}>
                          <AlertCircle className="w-4 h-4 text-orange-500" />
                          <span className="text-xs text-purple-600 hover:underline cursor-pointer">Need help?</span>
                        </div>
                      )}
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Weekly Activity */}
        <div className="col-span-4">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100 mb-6">
            <div className="flex items-center justify-between mb-2">
              <h3>Weekly Study Hours</h3>
            </div>
            <p className="text-xs text-gray-500 mb-6">
              <TrendingUp className="w-3 h-3 inline mr-1" />
              Best day: Thu • Weekend study is low
            </p>
            <div className="space-y-4">
              {weeklyProgress.map((day, index) => (
                <motion.div
                  key={index}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{day.day}</span>
                    <span className="text-sm">
                      {day.hours}h / {day.target}h
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(day.hours / day.target) * 100}%` }}
                      transition={{ duration: 0.8, delay: index * 0.05 }}
                      className={`h-2 rounded-full ${
                        day.hours >= day.target
                          ? "bg-gradient-to-r from-emerald-400 to-emerald-600"
                          : "bg-gradient-to-r from-purple-400 to-purple-600"
                      }`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl p-6 shadow-lg text-white">
            <h3 className="mb-4">Upcoming Deadlines</h3>
            <div className="space-y-3">
              <div className="bg-white/20 rounded-xl p-3">
                <div className="text-sm mb-1">Physics Lab Report</div>
                <div className="text-xs text-purple-200">2 days left</div>
              </div>
              <div className="bg-white/20 rounded-xl p-3">
                <div className="text-sm mb-1">Calculus Chapter 5</div>
                <div className="text-xs text-purple-200">6 days left</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
