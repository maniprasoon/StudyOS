import { useState } from "react";
import { motion } from "motion/react";
import { Brain, Sparkles, Send, ArrowLeft, Check } from "lucide-react";

export function GenerateStudyPlan({ onBack }: { onBack: () => void }) {
  const [topic, setTopic] = useState("");
  const [deadline, setDeadline] = useState("");
  const [plan, setPlan] = useState<{reply: string, tasks: any[]} | null>(null);
  const [completedTasks, setCompletedTasks] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    setError("");

    const prompt = `I need a detailed study plan for the topic: "${topic}". My deadline/timeframe is: "${deadline || "not specified"}". Please break it down into actionable steps.`;
    
    try {
      const res = await fetch("http://localhost:8000/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ 
          messages: [{ role: "user", content: prompt }], 
          mode: "study_plan" 
        })
      });
      if (!res.ok) throw new Error("Failed to generate plan");
      const data = await res.json();
      setPlan({ reply: data.reply, tasks: data.plan_tasks || [] });
      setCompletedTasks(new Set());
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl shadow-xl overflow-hidden border border-purple-100">
      <div className="p-6 border-b border-purple-100 flex items-center justify-between bg-gradient-to-r from-purple-50 to-white">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white rounded-xl transition-colors shadow-sm">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl flex items-center justify-center shadow-lg">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">AI Study Planner</h2>
              <p className="text-xs text-gray-500">Generate structured milestones in seconds</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
        {!plan ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto space-y-6 mt-10">
            <div className="bg-white p-8 rounded-3xl shadow-md border border-purple-100">
              <h3 className="text-lg font-semibold mb-6 text-gray-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-500" /> What do you want to learn?
              </h3>
              
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Topic or Goal</label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., Master React Fundamentals"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Deadline or Timeframe (Optional)</label>
                  <input
                    type="text"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    placeholder="e.g., 2 weeks"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

              <button
                onClick={handleGenerate}
                disabled={loading || !topic}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Generating your plan...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" /> Generate Plan
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-md border border-purple-100 max-w-none">
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">{plan.reply}</p>
              
              <div className="space-y-4">
                {plan.tasks.map((task, idx) => (
                  <div 
                    key={idx} 
                    className={`p-5 rounded-2xl border transition-all ${completedTasks.has(idx) ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200 hover:border-purple-300'}`}
                  >
                    <div className="flex items-start gap-4">
                      <button 
                        onClick={() => {
                          const newSet = new Set(completedTasks);
                          if (newSet.has(idx)) newSet.delete(idx);
                          else newSet.add(idx);
                          setCompletedTasks(newSet);
                        }}
                        className={`mt-1 min-w-[24px] h-6 rounded-full border-2 flex items-center justify-center transition-colors ${completedTasks.has(idx) ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 text-transparent hover:border-purple-400 hover:text-purple-400'}`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`font-semibold text-lg ${completedTasks.has(idx) ? 'text-green-800 line-through opacity-70' : 'text-gray-800'}`}>{task.task}</h4>
                          <span className="text-xs font-medium px-2 py-1 bg-purple-100 text-purple-700 rounded-lg whitespace-nowrap">{task.timeframe}</span>
                        </div>
                        <p className={`text-sm ${completedTasks.has(idx) ? 'text-green-600 opacity-70' : 'text-gray-600'}`}>{task.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-8 flex justify-center gap-4">
              <button 
                onClick={() => setPlan(null)}
                className="px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium shadow-sm"
              >
                Start Over
              </button>
              <button 
                onClick={() => alert("Plan saved to your progress tracker! (Mocked)")}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-medium"
              >
                Save Plan to Tracker
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
