import { motion } from "motion/react";
import { useState } from "react";
import { Send, Users, Video, Phone, Paperclip, Smile, ArrowLeft, Sparkles, FileText, CheckSquare, Upload, Clock, Play, Pause } from "lucide-react";

interface CollaboratorChatProps {
  onBack: () => void;
}

export function CollaboratorChat({ onBack }: CollaboratorChatProps) {
  const [message, setMessage] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"chat" | "tasks" | "notes" | "files" | "sessions">("chat");
  const [showAIMenu, setShowAIMenu] = useState(false);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(25);

  const groups = [
    {
      name: "Math Study Group",
      members: 5,
      avatar: "M",
      color: "from-purple-400 to-purple-600",
      lastMessage: "Let's meet at 3 PM for the calculus review",
      online: 3,
    },
    {
      name: "Physics Lab Partners",
      members: 4,
      avatar: "P",
      color: "from-blue-400 to-blue-600",
      lastMessage: "Don't forget to bring your lab notes tomorrow",
      online: 2,
    },
    {
      name: "Chemistry Project Team",
      members: 6,
      avatar: "C",
      color: "from-pink-400 to-pink-600",
      lastMessage: "Great work on the presentation everyone!",
      online: 4,
    },
  ];

  const messages = [
    { sender: "Sarah", text: "Hey everyone! Ready for today's study session?", time: "10:30 AM", avatar: "S", color: "bg-purple-400" },
    { sender: "You", text: "Yes! I've prepared the notes we discussed", time: "10:32 AM", avatar: "Y", color: "bg-blue-500" },
    { sender: "Mike", text: "Can someone explain the integration problem from chapter 5?", time: "10:35 AM", avatar: "M", color: "bg-emerald-400" },
    { sender: "Emma", text: "Sure! Let me share my screen", time: "10:36 AM", avatar: "E", color: "bg-pink-400" },
  ];

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <motion.button
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center border border-purple-100"
        >
          <ArrowLeft className="w-5 h-5 text-purple-600" />
        </motion.button>
        <h1 className="text-3xl">Collaboration Hub</h1>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Groups Sidebar */}
        <div className="col-span-4">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
            <h3 className="mb-4">Your Groups</h3>
            <div className="space-y-3">
              {groups.map((group, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, x: 5 }}
                  onClick={() => setSelectedGroup(index)}
                  className={`p-4 rounded-xl cursor-pointer transition-all ${
                    selectedGroup === index
                      ? "bg-purple-100 border-2 border-purple-400"
                      : "bg-gray-50 border-2 border-transparent hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-12 h-12 bg-gradient-to-br ${group.color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                      {group.avatar}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm mb-1">{group.name}</h4>
                      <p className="text-xs text-gray-500">{group.members} members</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 truncate">{group.lastMessage}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-xs text-green-600">{group.online} online</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-4 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl shadow-lg"
            >
              + Create New Group
            </motion.button>
          </div>
        </div>

        {/* Chat Area */}
        <div className="col-span-8">
          <div className="bg-white rounded-2xl shadow-lg border border-purple-100 h-[600px] flex flex-col">
            {/* Chat Header */}
            <div className="border-b border-gray-200">
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${groups[selectedGroup].color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                    {groups[selectedGroup].avatar}
                  </div>
                  <div>
                    <h3>{groups[selectedGroup].name}</h3>
                    <p className="text-xs text-gray-500">{groups[selectedGroup].online} members online</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowAIMenu(!showAIMenu)}
                      className="px-3 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl flex items-center gap-2 shadow-md text-sm"
                    >
                      <Sparkles className="w-4 h-4" />
                      AI Helper
                    </motion.button>
                    {showAIMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute right-0 top-12 bg-white rounded-xl shadow-xl border border-gray-200 p-2 w-48 z-10"
                      >
                        {["Summarize chat", "Extract action items", "Generate quiz", "Explain last question"].map((action) => (
                          <button
                            key={action}
                            className="w-full text-left px-3 py-2 text-sm hover:bg-purple-50 rounded-lg transition-colors"
                          >
                            {action}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center"
                  >
                    <Phone className="w-5 h-5 text-purple-600" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center"
                  >
                    <Video className="w-5 h-5 text-purple-600" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center"
                  >
                    <Users className="w-5 h-5 text-purple-600" />
                  </motion.button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 px-4">
                {[
                  { id: "chat" as const, label: "Chat" },
                  { id: "tasks" as const, label: "Tasks" },
                  { id: "notes" as const, label: "Notes" },
                  { id: "files" as const, label: "Files" },
                  { id: "sessions" as const, label: "Sessions" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 text-sm transition-all ${
                      activeTab === tab.id
                        ? "border-b-2 border-purple-600 text-purple-600"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
              {activeTab === "chat" && (
                <>
                  {/* Pinned Messages */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 mb-4">
                    <div className="text-xs text-yellow-700 mb-1">📌 Pinned</div>
                    <div className="text-sm text-gray-700">Meeting tomorrow at 3 PM - Don't forget your notes!</div>
                  </div>

                  {/* Messages */}
                  {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex gap-3 ${msg.sender === "You" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-10 h-10 ${msg.color} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                    {msg.avatar}
                  </div>
                  <div className={`max-w-md ${msg.sender === "You" ? "items-end" : ""}`}>
                    <p className="text-xs text-gray-500 mb-1">{msg.sender}</p>
                    <div
                      className={`p-3 rounded-2xl ${
                        msg.sender === "You"
                          ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white"
                          : "bg-white shadow-md"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{msg.time}</p>
                  </div>
                </motion.div>
              ))}
                </>
              )}

              {activeTab === "tasks" && (
                <div className="space-y-3">
                  {["Review chapter 5 notes", "Complete practice problems", "Prepare presentation slides"].map((task, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center gap-3">
                      <input type="checkbox" className="w-5 h-5 rounded border-gray-300" />
                      <span className="flex-1">{task}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "notes" && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="mb-4">Shared Notes</h3>
                  <textarea
                    className="w-full h-96 p-4 bg-gray-50 rounded-xl border border-gray-200 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
                    placeholder="Start typing shared notes..."
                  />
                </div>
              )}

              {activeTab === "files" && (
                <div className="space-y-3">
                  {["lecture-notes.pdf", "assignment-2.docx", "study-guide.png"].map((file, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center gap-3">
                      <Upload className="w-5 h-5 text-purple-600" />
                      <span className="flex-1">{file}</span>
                      <button className="text-sm text-purple-600 hover:underline">Download</button>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "sessions" && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl p-8 text-white text-center shadow-lg">
                    <h3 className="text-xl mb-4">Focus Session</h3>
                    <div className="text-6xl mb-6">{timerMinutes}:00</div>
                    <div className="flex gap-3 justify-center">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsTimerRunning(!isTimerRunning)}
                        className="px-6 py-3 bg-white text-purple-600 rounded-xl flex items-center gap-2"
                      >
                        {isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                        {isTimerRunning ? "Pause" : "Start"}
                      </motion.button>
                      <button className="px-6 py-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors">
                        Reset
                      </button>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                    <h3 className="mb-4">Session Agenda</h3>
                    <div className="space-y-2">
                      {["Review integration formulas", "Practice problem set", "Discuss difficult concepts"].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-2">
                          <input type="checkbox" className="w-4 h-4" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                    <h3 className="mb-3">End-of-Session Summary</h3>
                    <textarea
                      className="w-full h-32 p-3 bg-white rounded-xl border border-blue-200 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="What did you accomplish? Key takeaways..."
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            {activeTab === "chat" && (
              <div className="p-4 border-t border-gray-200">
                <div className="flex gap-2 items-center">
                  <button className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200">
                    <Paperclip className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200">
                    <Smile className="w-5 h-5 text-gray-600" />
                  </button>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg"
                >
                  <Send className="w-5 h-5 text-white" />
                </motion.button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
