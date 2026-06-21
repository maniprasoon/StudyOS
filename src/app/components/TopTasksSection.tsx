import { motion } from "motion/react";
import { CheckCircle, Clock } from "lucide-react";
import { useState } from "react";

export function TopTasksSection() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Complete Calculus Problem Set", subject: "Math", dueTime: "2:00 PM", completed: false, color: "bg-purple-100 text-purple-700" },
    { id: 2, name: "Review Physics Lab Notes", subject: "Physics", dueTime: "4:30 PM", completed: false, color: "bg-blue-100 text-blue-700" },
    { id: 3, name: "Read Chemistry Chapter 5", subject: "Chemistry", dueTime: "6:00 PM", completed: false, color: "bg-pink-100 text-pink-700" },
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 1.9 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100"
    >
      <h3 className="mb-4">Today's Top 3 Tasks</h3>
      <div className="space-y-3">
        {tasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ x: 10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 2 + index * 0.1 }}
            whileHover={{ x: 3, transition: { duration: 0.2 } }}
            className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
            onClick={() => toggleTask(task.id)}
          >
            <div
              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${
                task.completed ? "bg-gradient-to-br from-purple-500 to-purple-600 border-transparent" : "border-gray-300"
              }`}
            >
              {task.completed && <CheckCircle className="w-4 h-4 text-white" />}
            </div>

            <div className="flex-1 min-w-0">
              <div className={`text-sm mb-1 ${task.completed ? "line-through text-gray-400" : ""}`}>
                {task.name}
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${task.color}`}>
                  {task.subject}
                </span>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  {task.dueTime}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
