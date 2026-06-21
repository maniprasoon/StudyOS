import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, AlertCircle, BookOpen, Plus, MessageSquare, Trash2, Edit3 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatSession {
  id: string;
  title: string;
  mode: "tutor" | "quiz";
  messages: Message[];
}

export function AIProfessorPage({ initialMode = "tutor" }: { initialMode?: "tutor" | "quiz" }) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  type PortraitMode = "greeting" | "explaining" | "thinking" | "good-job" | "solving" | "complex-topic" | "error-handling";

  const [input, setInput] = useState("");
  const [emotion, setEmotion] = useState<"neutral" | "smile" | "thinking" | "serious">("neutral");
  const [portraitMode, setPortraitMode] = useState<PortraitMode>("greeting");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize
  useEffect(() => {
    const saved = localStorage.getItem("ai_sessions");
    if (saved) {
      const parsed = JSON.parse(saved);
      setSessions(parsed);
      if (parsed.length > 0) {
        setCurrentSessionId(parsed[0].id);
      } else {
        createNewSession(initialMode);
      }
    } else {
      createNewSession(initialMode);
    }
  }, [initialMode]);

  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem("ai_sessions", JSON.stringify(sessions));
    }
  }, [sessions]);

  const createNewSession = (newMode: "tutor" | "quiz") => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: `New ${newMode === "tutor" ? "Tutoring" : "Quiz"} Session`,
      mode: newMode,
      messages: [{
        role: "assistant",
        content: newMode === "quiz"
          ? "Hello! I am Sensei, your AI Professor. What topic would you like the quiz to be about?"
          : "Hello! I am Sensei, your AI Professor. What topic would you like me to explain or tutor you on today?"
      }]
    };
    setSessions(prev => [newSession, ...prev]);
    setCurrentSessionId(newSession.id);
    setEmotion("neutral");
    setPortraitMode("greeting");
  };

  const deleteSession = (sessionId: string) => {
    const remaining = sessions.filter(s => s.id !== sessionId);
    setSessions(remaining);

    if (currentSessionId === sessionId) {
      if (remaining.length > 0) {
        setCurrentSessionId(remaining[0].id);
      } else {
        createNewSession(initialMode);
      }
    }
  };

  const renameSession = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    const newTitle = window.prompt("Rename chat", session.title);
    if (!newTitle?.trim()) return;

    setSessions(prev => prev.map(s => s.id === sessionId ? { ...s, title: newTitle.trim() } : s));
  };

  const currentSession = sessions.find(s => s.id === currentSessionId);
  const messages = currentSession?.messages || [];
  const mode = currentSession?.mode || "tutor";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !currentSessionId) return;
    
    const userMsg = input;
    setInput("");
    
    const updatedMessages: Message[] = [...messages, { role: "user", content: userMsg }];
    
    setSessions(prev => prev.map(s => {
      if (s.id === currentSessionId) {
        const normalized = userMsg.trim().toLowerCase();
        const shouldUseAsTitle = s.messages.length === 1 && normalized.length > 3 && !["hi", "hello", "yes", "yeah", "yep", "sure", "ok", "okay"].includes(normalized);
        const newTitle = shouldUseAsTitle ? userMsg.slice(0, 30) + "..." : s.title;
        return { ...s, title: newTitle, messages: updatedMessages };
      }
      return s;
    }));
    
    setLoading(true);
    setEmotion("thinking");
    setPortraitMode("thinking");

    try {
      const res = await fetch("http://localhost:8000/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ messages: updatedMessages, mode })
      });
      if (res.ok) {
        const data = await res.json();
        setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, messages: [...updatedMessages, { role: "assistant", content: data.reply }] } : s));
        setEmotion(data.emotion);
        setPortraitMode(getPortraitModeFromResponse(data.emotion, data.reply));
      } else {
        const errorData = await res.json();
        throw new Error(errorData.detail || "Failed to fetch response");
      }
    } catch (err: any) {
      console.error(err);
      setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, messages: [...updatedMessages, { role: "assistant", content: `Error: ${err.message}` }] } : s));
      setEmotion("serious");
      setPortraitMode("error-handling");
    } finally {
      setLoading(false);
    }
  };

  const getPortraitModeFromResponse = (aiEmotion: string, reply: string): PortraitMode => {
    const text = reply.toLowerCase();

    if (/error|sorry|unable|failed/i.test(reply)) {
      return "error-handling";
    }

    if (/topic|what topic|quiz|tutor/i.test(text) && !/great|good job|well done|correct/i.test(text)) {
      return "greeting";
    }

    if (aiEmotion === "smile" || /great|good job|nice|excellent/i.test(text)) {
      return "good-job";
    }

    if (aiEmotion === "serious" || /difficult|complex|challenging|hard/i.test(text)) {
      return "complex-topic";
    }

    if (aiEmotion === "thinking" || /let's solve|let me solve|solve/i.test(text)) {
      return "solving";
    }

    if (aiEmotion === "neutral" || /explain|explanation|explain/i.test(text)) {
      return "explaining";
    }

    return "explaining";
  };

  const portraitData: Record<PortraitMode, { file: string; alt: string; animate: any; transition: any }> = {
    greeting: {
      file: "/greeting.png",
      alt: "Sensei greeting",
      animate: { y: [0, -6, 0], rotate: [0, 2, 0], scale: [1, 1.02, 1] },
      transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
    },
    explaining: {
      file: "/explaining.png",
      alt: "Sensei explaining",
      animate: { x: [0, 4, 0], rotate: [0, 1, -1, 0], scale: [1, 1.01, 1] },
      transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
    },
    thinking: {
      file: "/solving.png",
      alt: "Sensei thinking",
      animate: { y: [0, 3, 0], rotate: [0, 0, 0], scale: [1, 1, 1] },
      transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
    },
    "good-job": {
      file: "/good%20job.png",
      alt: "Sensei celebrating",
      animate: { y: [0, -5, 0], scale: [1, 1.03, 1] },
      transition: { duration: 2.5, repeat: Infinity, ease: "easeOut" }
    },
    solving: {
      file: "/solving.png",
      alt: "Sensei solving",
      animate: { rotate: [0, 1, -1, 0], scale: [1, 1.02, 1] },
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
    },
    "complex-topic": {
      file: "/complex%20topic.png",
      alt: "Sensei tackling a complex topic",
      animate: { x: [0, -3, 0, 3, 0], rotate: [0, 0, 0, 0, 0] },
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    },
    "error-handling": {
      file: "/error%20handling.png",
      alt: "Sensei handling an error",
      animate: { x: [0, 2, 0], rotate: [0, 0, 0], scale: [1, 0.98, 1] },
      transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
    }
  };

  const getEmotionIcon = () => {
    const data = portraitData[portraitMode];

    return (
      <img
        src={data.file}
        alt={data.alt}
        className="w-full h-full object-cover"
        draggable={false}
      />
    );
  };

  return (
    <div className="flex h-[calc(100vh-80px)] bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl overflow-hidden shadow-xl border border-purple-100 m-8">
      
      {/* Avatar & Sidebar Panel */}
      <div className="w-1/3 bg-white border-r border-purple-100 flex flex-col relative overflow-hidden">
        {/* Top half: Avatar */}
        <div className="p-8 flex flex-col items-center justify-center border-b border-purple-50 shrink-0">
          <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-purple-200/50 rounded-full blur-[80px]" />
          
          <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 text-center relative z-10">
            Sensei<br/><span className="text-sm font-normal text-gray-500">AI Professor</span>
          </h2>
          
          <motion.div
            animate={portraitData[portraitMode].animate}
            transition={portraitData[portraitMode].transition}
            className="w-48 h-48 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full shadow-2xl overflow-hidden border-4 border-white mb-6 relative z-10"
          >
            {getEmotionIcon()}
            
            <AnimatePresence>
              {emotion === "thinking" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute -top-2 -right-2 bg-white p-2 rounded-full shadow-lg"
                >
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-75" />
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-150" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Mode Selector */}
          <div className="w-full max-w-xs flex bg-gray-100 p-1 rounded-xl mb-4 z-10">
            <button
              onClick={() => {
                if (mode !== "tutor") createNewSession("tutor");
              }}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === "tutor" ? "bg-white text-purple-600 shadow-md" : "text-gray-500"
              }`}
            >
              Tutor Mode
            </button>
            <button
              onClick={() => {
                if (mode !== "quiz") createNewSession("quiz");
              }}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === "quiz" ? "bg-white text-purple-600 shadow-md" : "text-gray-500"
              }`}
            >
              Quiz Mode
            </button>
          </div>
          
          <button 
            onClick={() => createNewSession(mode)}
            className="w-full max-w-xs flex items-center justify-center gap-2 py-3 bg-purple-50 hover:bg-purple-100 text-purple-600 rounded-xl transition-colors font-medium text-sm z-10"
          >
            <Plus className="w-4 h-4" /> New Chat
          </button>
        </div>

        {/* Bottom half: Session List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 z-10 bg-gray-50/50">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2 mt-2">Chat History</h3>
          {sessions.map(s => (
            <div
              key={s.id}
              onClick={() => {
                setCurrentSessionId(s.id);
                setEmotion("neutral");
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left cursor-pointer ${currentSessionId === s.id ? 'bg-purple-100 text-purple-900 shadow-sm' : 'hover:bg-gray-100 text-gray-600'}`}
            >
              <MessageSquare className={`w-4 h-4 flex-shrink-0 ${currentSessionId === s.id ? 'text-purple-500' : 'text-gray-400'}`} />
              <div className="flex-1 truncate">
                <div className="text-sm font-medium truncate">{s.title}</div>
                <div className="text-[10px] font-bold opacity-60 uppercase">{s.mode}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    renameSession(s.id);
                  }}
                  className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
                  title="Rename chat"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation();
                    deleteSession(s.id);
                  }}
                  className="p-2 rounded-full hover:bg-gray-100 text-red-500"
                  title="Delete chat"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-gray-50/50 relative">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
          <BookOpen className="w-full h-full p-20" />
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6 relative z-10">
          {messages.map((msg, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-2xl ${
                  msg.role === "user"
                    ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg rounded-tr-sm"
                    : "bg-white border border-purple-100 shadow-md rounded-tl-sm text-gray-800"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2 text-purple-600">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Sensei</span>
                  </div>
                )}
                <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-purple-100 shadow-md rounded-2xl rounded-tl-sm p-4 flex gap-2 items-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-75" />
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-150" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-6 bg-white border-t border-purple-100 z-10">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder={`Ask a question or tell me a topic to ${mode === "quiz" ? "quiz you on" : "explain"}...`}
              className="w-full py-4 pl-6 pr-16 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-400/10 transition-all"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="absolute right-2 p-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl text-white disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
