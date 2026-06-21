import { motion } from "motion/react";
import { Link } from "react-router";
import { Clock, Calendar, Sparkles, ShieldCheck, BookOpen, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";

export function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 selection:bg-sky-200/40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(124,58,237,0.12),_transparent_28%)] pointer-events-none" />
      <div className="absolute top-[-8%] right-[-10%] h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] h-96 w-96 rounded-full bg-violet-300/15 blur-3xl" />

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link to="/" className="flex items-center gap-3">
            <Logo className="h-10 w-10" />
            <span className="text-xl font-semibold tracking-tight text-slate-900">StudyOS</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-slate-900">Features</a>
            <a href="#library" className="transition hover:text-slate-900">Library</a>
            <a href="#about" className="transition hover:text-slate-900">About</a>
          </nav>
          <Link to="/login" className="rounded-full bg-[#5b3b8c] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:bg-violet-800">
            Start using StudyOS
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <section className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7 }} className="inline-flex items-center gap-3 rounded-full bg-sky-100/90 px-4 py-2 text-sm text-slate-700 ring-1 ring-slate-200 shadow-sm shadow-sky-100/70">
              <Sparkles className="h-4 w-4 text-sky-500" />
              <span className="font-medium uppercase tracking-[0.24em] text-sky-700">Next-gen academic OS</span>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7, delay: 0.1 }}>
              <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl">
                Your Cognitive Journey,<br />
                <span className="bg-gradient-to-r from-sky-500 via-violet-500 to-slate-900 bg-clip-text text-transparent">Optimized by AI.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                StudyOS combines neural learning patterns with modern AI workflows to help you retain information, master subjects, and stay organized without the stress.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7, delay: 0.2 }} className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5b3b8c] hover:bg-violet-800 px-7 py-4 text-base font-semibold text-white shadow-[0_25px_60px_rgba(59,130,246,0.24)] transition hover:-translate-y-1">
                Start using StudyOS <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-4 text-base font-medium text-slate-700 transition hover:border-slate-400/80">
                View Demo
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7, delay: 0.3 }} className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span className="rounded-full border border-slate-200 bg-white px-3 py-2">Trusted by 10,000+ top scholars</span>
              <div className="flex -space-x-3">
                <div className="h-10 w-10 rounded-full bg-violet-500/80 ring-2 ring-white" />
                <div className="h-10 w-10 rounded-full bg-sky-500/80 ring-2 ring-white" />
                <div className="h-10 w-10 rounded-full bg-slate-200 ring-2 ring-white" />
              </div>
            </motion.div>
          </section>

          <motion.section initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7, delay: 0.15 }} className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-white p-6 shadow-[0_40px_120px_rgba(15,23,42,0.08)]">
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white to-transparent" />
            <div className="flex items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-600">Active Now</p>
                <h2 className="mt-2 text-lg font-semibold text-slate-950">Meet Professor Miyamura</h2>
              </div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-6 grid gap-4 rounded-[32px] border border-slate-200 bg-slate-50 p-5">
              <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-slate-100 shadow-[0_20px_80px_rgba(15,23,42,0.08)]">
                <img src="/explaining.png" alt="Professor Miyamura" className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 rounded-b-[28px] bg-gradient-to-t from-slate-100 to-transparent px-5 py-4">
                  <span className="text-sm text-slate-700">Professor Miyamura</span>
                </div>
              </div>
              <div className="space-y-3 px-1">
                <p className="text-sm text-slate-700">"I’ve noticed you’re struggling with the Neural Plasticity module. Would you like me to create a visual mind-map for this?"</p>
                <div className="rounded-3xl border border-slate-200 bg-slate-100 p-4 text-sm text-slate-700">
                  <div className="mb-2 text-slate-500">Generating Neural Network...</div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-5/6 rounded-full bg-gradient-to-r from-sky-500 to-violet-500 animate-[pulse_1.8s_ease-in-out_infinite]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        </div>

        <section id="features" className="mt-24 grid gap-6 lg:grid-cols-4">
          {[
            {
              icon: ShieldCheck,
              title: "AI Sensei",
              description: "Real-time tutoring that adapts to your pace and identifies knowledge gaps.",
            },
            {
              icon: BookOpen,
              title: "Neural Library",
              description: "Semantic search and automated cross-referencing across all your course materials.",
            },
            {
              icon: Clock,
              title: "Focus Engine",
              description: "Smart deep-work sessions with adaptive blocking and cognitive recovery periods.",
            },
            {
              icon: Calendar,
              title: "Nexus Calendar",
              description: "Intelligent scheduling that balances study loads with your natural rhythms.",
            },
          ].map((feature, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, delay: 0.1 * index }} className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40 backdrop-blur-xl">
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-violet-50 text-violet-600 shadow-[0_20px_60px_rgba(139,92,246,0.16)]">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>
            </motion.div>
          ))}
        </section>

        <section id="library" className="mt-24 rounded-[40px] bg-[#5b3b8c] p-10 shadow-2xl overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.1),_transparent_50%)] pointer-events-none" />
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center relative z-10">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7 }}>
              <h2 className="text-4xl font-bold text-white sm:text-5xl">Personalized AI Interaction</h2>
              <div className="mt-8 space-y-6">
                {[
                  "Complex concept simplification using the Feynman Technique.",
                  "Automated flashcard generation from your voice notes.",
                  "Active recall drills triggered during peak focus hours."
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                      <ShieldCheck className="h-4 w-4 text-white" />
                    </div>
                    <p className="text-violet-100">{text}</p>
                  </div>
                ))}
              </div>
              <Link to="/login" className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-[#5b3b8c] shadow-lg transition hover:scale-105">
                Start using StudyOS
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7, delay: 0.1 }} className="rounded-[36px] bg-white/10 p-8 shadow-2xl backdrop-blur-md border border-white/20">
              <div className="space-y-4 rounded-[30px] bg-white p-6 shadow-sm">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-3xl bg-gradient-to-br from-sky-400 to-violet-500" />
                    <div>
                      <p className="text-sm text-slate-500">Professor Miyamura</p>
                      <p className="text-sm font-semibold text-slate-900">Analyzing Lecture #24</p>
                    </div>
                  </div>
                  <p className="mt-5 text-slate-600">"Would you like me to turn this into a study guide with spaced repetition prompts?"</p>
                </div>
                <div className="rounded-3xl border border-sky-200/50 bg-sky-50 p-5 text-slate-900">
                  <p className="text-sm text-sky-700">Active learning sequence is ready.</p>
                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-sky-500 to-violet-500" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="mt-24 p-10 text-center flex flex-col items-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7 }} className="mb-8 flex justify-center">
            <Logo className="h-20 w-20" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: 0.2 }} className="text-4xl font-bold text-slate-950">Ready to upgrade your mind?</motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: 0.3 }} className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Join the new era of education. No more passive learning, only cognitive mastery.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: 0.4 }}>
            <Link to="/login" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#5b3b8c] hover:bg-violet-800 px-8 py-4 text-base font-semibold text-white shadow-xl transition hover:-translate-y-0.5">
              Start using StudyOS
            </Link>
          </motion.div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-slate-200 bg-white/90 px-6 py-8 text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm">© 2026 StudyOS. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <a href="#" className="transition hover:text-slate-900">System Status</a>
            <a href="#" className="transition hover:text-slate-900">Privacy Policy</a>
            <a href="#" className="transition hover:text-slate-900">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
