import { motion } from "motion/react";
import { Brain, FileQuestion } from "lucide-react";

export function AIQuickActions({ setActiveNav }: { setActiveNav: (nav: string) => void }) {
  const actions = [
    { id: "study-plan", icon: Brain, label: "Generate Study Plan", color: "from-purple-400 to-purple-600" },
    { id: "professor-quiz", icon: FileQuestion, label: "Create Quiz from Topic", color: "from-blue-400 to-blue-600" },
  ];

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 2.2 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100"
    >
      <h3 className="mb-4">AI Quick Actions</h3>
      <div className="space-y-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.id}
              onClick={() => setActiveNav(action.id)}
              initial={{ x: 10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 2.3 + index * 0.1 }}
              whileHover={{ x: 3, transition: { duration: 0.2 } }}
              className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gradient-to-r hover:from-purple-50 hover:to-purple-100 transition-all text-left"
            >
              <div className={`w-10 h-10 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center shadow-md`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm">{action.label}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
