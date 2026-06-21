import { useState } from "react";
import { Routes, Route, Navigate, useSearchParams, useNavigate } from "react-router";
import { Sparkles } from "lucide-react";
import { DashboardPortal } from "./components/DashboardPortal";
import { LandingPage } from "./components/LandingPage";
import { Logo } from "./components/Logo";
import { motion } from "motion/react";

function LoginScreen() {
  const [searchParams] = useSearchParams();
  const isRegisteringInitial = searchParams.get("register") === "true";
  
  const [isRegistering, setIsRegistering] = useState(isRegisteringInitial);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!password || (isRegistering ? (!email || !username) : !email)) {
      setError("Please fill in all required fields.");
      return;
    }

    setIsLoggingIn(true);

    try {
      if (isRegistering) {
        const res = await fetch("http://localhost:8000/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, username, password })
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.detail || "Registration failed");
        }
      } else {
        const res = await fetch("http://localhost:8000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ username: email, password })
        });
        if (!res.ok) {
          throw new Error("Invalid credentials");
        }
        const data = await res.json();
        localStorage.setItem("token", data.access_token);
        navigate("/dashboard");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.15),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(56,189,248,0.12),_transparent_24%)] pointer-events-none" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-10 lg:flex-row lg:items-center lg:justify-between">
        <motion.div initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl rounded-[40px] border border-slate-200 bg-white p-10 shadow-[0_40px_120px_rgba(15,23,42,0.08)] lg:w-[55%]">
          <div className="mb-6 flex items-center gap-3 rounded-full bg-violet-50 px-4 py-2 text-sm text-violet-700">
            <Logo className="h-8 w-8" />
            <span className="font-semibold">Welcome to StudyOS</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Login to your learning command center</h1>
          <p className="mt-4 text-slate-600">Sign in to continue your personalized AI-powered study flow, smart scheduling, and task mastery in one place.</p>

          <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
            {error && <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

            {isRegistering && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 outline-none transition focus:border-[#5b3b8c] focus:ring-2 focus:ring-violet-200"
                  placeholder="Enter your username"
                />
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Email {(!isRegistering) && "/ Username"}</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 outline-none transition focus:border-[#5b3b8c] focus:ring-2 focus:ring-violet-200"
                placeholder={isRegistering ? "Enter your email" : "Enter email or username"}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-slate-900 outline-none transition focus:border-[#5b3b8c] focus:ring-2 focus:ring-violet-200"
                placeholder="Enter your password"
              />
            </div>

            {!isRegistering && (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-500">
                <label className="flex items-center gap-2 text-slate-600">
                  <input type="checkbox" className="h-4 w-4 rounded border-slate-300 bg-white text-violet-500" />
                  Remember me
                </label>
                <button type="button" className="text-slate-600 transition hover:text-slate-900">Forgot password?</button>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="inline-flex w-full items-center justify-center gap-2 rounded-3xl bg-[#5b3b8c] hover:bg-violet-800 px-6 py-4 text-base font-semibold text-white shadow-lg transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoggingIn ? "Authenticating..." : isRegistering ? "Create Account" : "Sign In"}
            </button>

            <button
              type="button"
              onClick={() => { setIsRegistering(!isRegistering); setError(""); }}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-6 py-4 text-base font-medium text-slate-700 transition hover:bg-slate-100"
            >
              {isRegistering ? "Already have an account? Sign In" : "Create Account"}
            </button>
          </form>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="mt-10 rounded-[40px] border border-slate-200 bg-white p-8 shadow-[0_40px_120px_rgba(15,23,42,0.08)] lg:mt-0 lg:w-[42%]">
          <div className="rounded-[32px] bg-gradient-to-br from-violet-50 via-white to-purple-50 p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">StudyOS AI</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">AI-powered tutoring anytime</h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-violet-100 text-violet-600">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-7 space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm text-slate-600">"Generate a topic quiz, explain difficult concepts, and organize your course schedule—all from one dashboard."</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Focus mode</p>
                  <p className="mt-2 text-sm text-slate-700">Stay in the flow with deep-study sessions.</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Calendar sync</p>
                  <p className="mt-2 text-sm text-slate-700">Never miss deadlines with smart reminders.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Simple Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <DashboardPortal />
          </ProtectedRoute>
        } 
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}