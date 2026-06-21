import { motion, AnimatePresence } from "motion/react";
import {
  Home,
  BookOpen,
  GraduationCap,
  Trophy,
  Calendar,
  Settings,
  Bell,
  Search,
  Clock,
  Users,
  TrendingUp,
  Star,
  PlayCircle,
  BarChart3,
  Award,
  Target,
  CheckCircle,
  Sparkles,
  Plus,
  MessageCircle,
  MoreVertical,
  Flame,
  Zap,
  Library as LibraryIcon, 
  Moon, 
  Sun,
  Brain
} from "lucide-react";
import { useState, useEffect } from "react";
import { ProgressTracker } from "./ProgressTracker";
import { TopTasksSection } from "./TopTasksSection";
import { AIQuickActions } from "./AIQuickActions";
import { FocusSessionButton } from "./FocusSessionButton";
import { Library } from "./Library";
import { Settings as SettingsComponent } from "./Settings";
import { AIProfessorPage } from "./AIProfessorPage";
import { Logo } from "./Logo";
import { NotificationsPanel } from "./NotificationsPanel";
import { AchievementDetailsPanel } from "./AchievementDetailsPanel";
import { GenerateStudyPlan } from "./GenerateStudyPlan";
import { SmartCalendar } from "./SmartCalendar";
import { useTheme } from "next-themes";

export function DashboardPortal() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [showCollaborator, setShowCollaborator] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState<any>(null);
  const [userSettings, setUserSettings] = useState<any>(null);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const fetchUser = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/users/settings", {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
      });
      if (res.ok) {
        const data = await res.json();
        setUserSettings(data);
        if (data.is_first_login) {
          setActiveNav("settings");
        }
      }
    } catch (err) {
      console.error("Failed to fetch user");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const navItems = [
    { id: "dashboard", icon: Home, label: "Dashboard" },
    { id: "grades", icon: GraduationCap, label: "Grades" },
    { id: "achievements", icon: Trophy, label: "Achievements" },
    { id: "professor", icon: Brain, label: "AI Professor" },
    { id: "library", icon: LibraryIcon, label: "Library" },
    { id: "calendar", icon: Calendar, label: "Calendar" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  // Get current month info
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const enrolledCourses = [
    { title: "Fundamentals of UX for Application design", lessons: "12/24", color: "from-purple-400 to-purple-600", nextLesson: "Lesson 13 — User Research Methods", timeLeft: "4h" },
    { title: "Advanced Mathematics & Calculus", lessons: "8/20", color: "from-pink-400 to-pink-600", nextLesson: "Lesson 9 — Integration Techniques", timeLeft: "6h" },
  ];

  const stats = [
    { icon: Clock, label: "Timeline", value: `${Math.floor(Math.random() * 5) + 2} Hours`, color: "from-purple-400 to-purple-600", bg: "bg-purple-50", action: "View log" },
    { icon: BookOpen, label: "Courses", value: enrolledCourses.length.toString(), color: "from-blue-400 to-blue-600", bg: "bg-blue-50", action: "Open courses" },
  ];

  const instructors = [
    { name: "Sarah J.", avatar: "SJ", color: "bg-gradient-to-br from-purple-400 to-purple-600" },
    { name: "Mike T.", avatar: "MT", color: "bg-gradient-to-br from-blue-400 to-blue-600" },
    { name: "Emma W.", avatar: "EW", color: "bg-gradient-to-br from-pink-400 to-pink-600" },
  ];

  const schedule = [
    { time: "09:00 AM", title: "Mathematics Lecture", color: "bg-purple-400" },
    { time: "11:30 AM", title: "Physics Lab", color: "bg-blue-400" },
    { time: "02:00 PM", title: "Chemistry Quiz", color: "bg-pink-400" },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 overflow-hidden">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-20 bg-gradient-to-b from-purple-600 to-purple-800 flex flex-col items-center py-6 space-y-6"
      >
        <motion.div
          whileHover={{ scale: 1.02, rotate: 5 }}
          className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg cursor-pointer"
        >
          <GraduationCap className="w-7 h-7 text-purple-600" />
        </motion.div>

        <div className="flex-1 flex flex-col gap-4 pt-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveNav(item.id)}
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                  isActive
                    ? "bg-white text-purple-600 shadow-lg"
                    : "bg-purple-700/50 text-white hover:bg-purple-700"
                }`}
              >
                <Icon className="w-5 h-5" />
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-purple-100 px-8 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 rounded-2xl bg-slate-100 px-3 py-2 shadow-sm">
                <Logo className="h-8 w-8" />
                <span className="font-semibold text-slate-900">StudyOS</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Removed Dark Mode and Notification Buttons */}
              
              <div 
                onClick={() => setActiveNav("settings")}
                className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg cursor-pointer"
              >
                {userSettings?.username?.charAt(0).toUpperCase() || "U"}
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            {activeNav === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Welcome Banner */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="bg-gradient-to-r from-purple-500 to-purple-700 rounded-3xl p-8 mb-8 relative overflow-hidden shadow-xl"
                >
                  <div className="relative z-10">
                    <motion.p
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-purple-200 mb-2"
                    >
                      {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                    </motion.p>
                    <motion.h1
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-4xl text-white mb-2"
                    >
                      Welcome back, {userSettings?.username || "Student"}! 👋
                    </motion.h1>
                    <motion.p
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-purple-100"
                    >
                      Ready to continue your learning journey today?
                    </motion.p>
                  </div>

                  {/* Animated Character Illustration */}
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                    className="absolute right-48 top-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center shadow-2xl"
                  >
                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <GraduationCap className="w-20 h-20 text-white" />
                    </motion.div>
                  </motion.div>

                  {/* Focus Session Buttons */}
                  <FocusSessionButton />

                  {/* Floating Elements */}
                  <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 360] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-8 right-48 w-16 h-16 bg-yellow-400 rounded-2xl opacity-20"
                  />
                  <motion.div
                    animate={{ y: [0, 20, 0], rotate: [360, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="absolute bottom-8 right-32 w-12 h-12 bg-pink-400 rounded-full opacity-20"
                  />
                </motion.div>

                <div className="grid grid-cols-12 gap-6">
                  {/* Left Column */}
                  <div className="col-span-8 space-y-6">
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4">
                      {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                          <motion.div
                            key={stat.label}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.7 + index * 0.1 }}
                            whileHover={{
                              y: -3,
                              boxShadow: "0 8px 20px -5px rgba(147, 51, 234, 0.2)",
                              transition: { duration: 0.2 }
                            }}
                            onClick={() => {
                              if (stat.label === "Timeline") setActiveNav("calendar");
                              else setActiveNav("library");
                            }}
                            className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100 cursor-pointer group"
                          >
                            <motion.div
                              className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center mb-4`}
                              whileHover={{ rotate: 180 }}
                              transition={{ duration: 0.6 }}
                            >
                              <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                                <Icon className="w-5 h-5 text-white" />
                              </div>
                            </motion.div>
                            <div className="text-3xl mb-1">{stat.value}</div>
                            <div className="flex items-center justify-between">
                              <div className="text-gray-500 text-sm">{stat.label}</div>
                              <div className="text-xs text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                {stat.action} →
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Today's Schedule */}
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.5 }}
                      className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100 mt-6"
                      style={{ perspective: "1000px" }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-800">Today's Schedule</h3>
                        <button
                          onClick={() => setActiveNav("calendar")}
                          className="text-purple-600 hover:text-purple-700 text-xs font-medium"
                        >
                          View All
                        </button>
                      </div>
                      <div className="space-y-3">
                        {schedule.map((item, index) => (
                          <motion.div
                            key={index}
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1.6 + index * 0.1 }}
                            whileHover={{
                              scale: 1.02,
                              x: 4,
                              boxShadow: "0 10px 30px -5px rgba(147, 51, 234, 0.1)",
                              transition: { duration: 0.2 }
                            }}
                            onClick={() => setActiveNav("calendar")}
                            className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 cursor-pointer transform-gpu hover:bg-white border border-transparent hover:border-purple-100"
                          >
                            <motion.div
                              className={`w-1.5 h-10 ${item.color} rounded-full`}
                              whileHover={{ scaleY: 1.1 }}
                            />
                            <div className="flex-1">
                              <div className="text-sm font-medium text-gray-500 mb-0.5">{item.time}</div>
                              <div className="font-medium text-gray-800">{item.title}</div>
                            </div>
                            <motion.div
                              whileHover={{ x: 5 }}
                              className="text-purple-400"
                            >
                              →
                            </motion.div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Today's Top 3 Tasks */}
                    <div className="mt-6">
                      <TopTasksSection />
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="col-span-4 space-y-6">
                    {/* AI Quick Actions */}
                    <AIQuickActions setActiveNav={setActiveNav} />

                    {/* AI Study Assistant */}
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.2 }}
                      whileHover={{
                        scale: 1.02,
                        y: -5,
                        boxShadow: "0 20px 40px -10px rgba(147, 51, 234, 0.3)",
                        transition: { duration: 0.2 }
                      }}
                      onClick={() => setActiveNav("professor")}
                      className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 shadow-lg cursor-pointer text-white relative overflow-hidden"
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full"
                      />
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-3">
                          <motion.div
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.6 }}
                            className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg"
                          >
                            <Sparkles className="w-6 h-6 text-purple-600" />
                          </motion.div>
                          <h3 className="text-xl">AI Professor</h3>
                        </div>
                        <p className="text-purple-100 text-sm mb-3">
                          Get instant help with assignments, explanations, and study tips from your AI assistant.
                        </p>
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                          <span>Online & Ready</span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Progress Widget */}
                    <motion.div
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1.8 }}
                      whileHover={{
                        scale: 1.05,
                        y: -10,
                        rotateY: 5,
                        z: 50,
                        boxShadow: "0 30px 60px -15px rgba(236, 72, 153, 0.5)",
                        transition: { duration: 0.3 }
                      }}
                      onClick={() => setActiveNav("grades")}
                      className="bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl p-6 shadow-lg text-white cursor-pointer transform-gpu"
                      style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
                    >
                      <motion.div
                        whileHover={{ rotate: 180 }}
                        transition={{ duration: 0.6 }}
                      >
                        <TrendingUp className="w-8 h-8 mb-3" />
                      </motion.div>
                      <h3 className="text-xl mb-2">Weekly Progress</h3>
                      <div className="text-3xl mb-2">87%</div>
                      <p className="text-purple-100 text-sm">You're doing great! Keep it up! 🎉</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}


            {activeNav === "grades" && (
              <motion.div
                key="grades"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <ProgressTracker setActiveNav={setActiveNav} />
              </motion.div>
            )}

            {activeNav === "achievements" && (
              <motion.div
                key="achievements"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <h1 className="text-3xl mb-6">Achievements</h1>

                {/* Achievement Badges */}
                <div className="grid grid-cols-4 gap-6 mb-8">
                  {[
                    { title: "Quiz Master", icon: Target, color: "from-pink-400 to-pink-600", progress: 7, total: 10, description: "Complete 10 quizzes with 90%+ scores", nextTier: "Complete 25 quizzes for Master tier" },
                    { title: "Collaborator", icon: Users, color: "from-indigo-400 to-indigo-600", progress: 10, total: 10, description: "Join 10 study groups and actively participate", earnedDate: "May 3, 2026", nextTier: "Join 25 groups for Elite tier" },
                    { title: "Course Complete", icon: CheckCircle, color: "from-green-400 to-green-600", progress: 5, total: 10, description: "Complete 10 full courses with certification", nextTier: "Complete 10 more for Expert tier" },
                    { title: "Perfect Score", icon: Star, color: "from-yellow-400 to-orange-500", progress: 10, total: 10, description: "Achieve perfect scores on 10 assignments", earnedDate: "April 28, 2026", nextTier: "Get 25 perfect scores for Legend tier" },
                  ].map((achievement, index) => {
                    const Icon = achievement.icon;
                    const isUnlocked = achievement.progress >= achievement.total;
                    return (
                      <motion.div
                        key={index}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: index * 0.1, type: "spring" }}
                        whileHover={{
                          y: -8,
                          boxShadow: "0 15px 30px -8px rgba(147, 51, 234, 0.4)",
                          transition: { duration: 0.2 }
                        }}
                        onClick={() => setSelectedAchievement(achievement)}
                        className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100 flex flex-col items-center cursor-pointer"
                      >
                        <motion.div
                          className={`w-20 h-20 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center mb-4 shadow-xl ${
                            !isUnlocked ? "opacity-50 grayscale" : ""
                          }`}
                          whileHover={{ rotate: [0, -10, 10, 0] }}
                          transition={{ duration: 0.4 }}
                        >
                          <Icon className="w-10 h-10 text-white" />
                        </motion.div>
                        <h3 className="text-center text-sm mb-2">{achievement.title}</h3>
                        {!isUnlocked && (
                          <div className="w-full">
                            <div className="text-xs text-gray-500 text-center mb-1">
                              {achievement.progress}/{achievement.total}
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div
                                className={`h-1.5 bg-gradient-to-r ${achievement.color} rounded-full`}
                                style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                              />
                            </div>
                          </div>
                        )}
                        {isUnlocked && (
                          <span className="text-xs text-green-600">✓ Unlocked</span>
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Streaks Section */}
                <h2 className="text-xl mb-4">Streaks</h2>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { label: "Study Streak", value: "14", unit: "days", icon: Flame, color: "from-orange-400 to-red-500" },
                    { label: "Task Streak", value: "7", unit: "days", icon: CheckCircle, color: "from-green-400 to-emerald-500" },
                    { label: "Quiz Streak", value: "5", unit: "days", icon: Zap, color: "from-yellow-400 to-orange-500" },
                  ].map((streak, idx) => {
                    const Icon = streak.icon;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100 text-center"
                      >
                        <div className={`w-16 h-16 bg-gradient-to-br ${streak.color} rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="text-3xl mb-1">{streak.value}</div>
                        <div className="text-sm text-gray-500">{streak.unit}</div>
                        <div className="text-xs text-gray-400 mt-1">{streak.label}</div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Recent Achievements */}
                <h2 className="text-xl mb-4">Recent Achievements</h2>
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
                  <div className="space-y-3">
                    {[
                      { title: "Perfect Score", date: "2 days ago", icon: Star, color: "from-yellow-400 to-orange-500" },
                      { title: "Collaborator", date: "5 days ago", icon: Users, color: "from-indigo-400 to-indigo-600" },
                      { title: "Week Warrior", date: "1 week ago", icon: Trophy, color: "from-purple-400 to-purple-600" },
                      { title: "Speed Reader", date: "2 weeks ago", icon: BookOpen, color: "from-blue-400 to-blue-600" },
                      { title: "Focus Master", date: "3 weeks ago", icon: Target, color: "from-pink-400 to-pink-600" },
                    ].map((recent, idx) => {
                      const Icon = recent.icon;
                      return (
                        <motion.div
                          key={idx}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.7 + idx * 0.05 }}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
                        >
                          <div className={`w-12 h-12 bg-gradient-to-br ${recent.color} rounded-xl flex items-center justify-center shadow-md`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm">{recent.title}</div>
                            <div className="text-xs text-gray-500">{recent.date}</div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}



            {activeNav.startsWith("professor") && (
              <motion.div
                key="professor"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="col-span-12"
              >
                <AIProfessorPage initialMode={activeNav === "professor-quiz" ? "quiz" : "tutor"} />
              </motion.div>
            )}

            {activeNav === "library" && (
              <motion.div
                key="library"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Library />
              </motion.div>
            )}

            {activeNav === "calendar" && (
              <motion.div
                key="calendar"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="h-[calc(100vh-80px)]"
              >
                <SmartCalendar />
              </motion.div>
            )}

            {activeNav === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                {userSettings?.is_first_login && (
                  <div className="bg-yellow-100 text-yellow-800 p-4 rounded-xl mb-6 flex items-center gap-3">
                    <span className="text-xl">👋</span>
                    <p>Welcome to StudyOS! Please complete your profile to continue.</p>
                  </div>
                )}
                <SettingsComponent userSettings={userSettings} onUpdate={fetchUser} />
              </motion.div>
            )}
            {activeNav === "study-plan" && (
              <motion.div
                key="study-plan"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="h-[calc(100vh-80px)]"
              >
                <GenerateStudyPlan onBack={() => setActiveNav("dashboard")} />
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>

      {/* Achievement Details Panel */}
      <AchievementDetailsPanel
        isOpen={!!selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
        achievement={selectedAchievement}
      />
    </div>
  );
}
