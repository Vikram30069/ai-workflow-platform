"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Mail, ChevronRight, Globe, ArrowRight, Eye, EyeOff, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate login for frontend presentation
    setTimeout(() => {
      if (email && password) {
        // Successful login mock
        localStorage.setItem("auth_token", "mock_jwt_token");
        router.push("/");
      } else {
        setError("Please enter a valid email and password.");
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 flex flex-col">
      {/* 1. BRANDING HEADER (Matches NICE layout) */}
      <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between z-10">
        <div className="flex items-center gap-12">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push("/")}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-black shadow-md shadow-blue-500/20">
              iF
            </div>
            <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-800 dark:from-white dark:to-slate-200">
              Intelli<span className="text-blue-600">Flow</span>
            </span>
          </div>

          {/* Minimal Nav links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-500 dark:text-slate-400">
            <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors">Platform</span>
            <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors">Products</span>
            <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors">Industries</span>
            <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors">Solutions</span>
            <span className="hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors">Company</span>
          </nav>
        </div>

        {/* Action controls */}
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer">
            <Globe className="w-4 h-4 text-slate-400" />
            <span>EN</span>
          </div>
          <Button 
            onClick={() => router.push("/")}
            variant="outline" 
            className="hidden md:flex rounded-full px-5 border-slate-200 hover:bg-slate-50 font-semibold gap-1 items-center"
          >
            Request a Quote
          </Button>
          <Button 
            onClick={() => router.push("/")}
            className="bg-slate-900 dark:bg-slate-50 hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-semibold rounded-full px-6 py-5 gap-2 shadow-lg shadow-slate-950/10 flex items-center group"
          >
            Get Started
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </div>
      </header>

      {/* 2. DUAL-PANE MAIN BANNER (Inspired by NICE UI screenshot) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 pb-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* LEFT COLUMN: Deeply Premium Glassmorphic Login Form (5 cols) */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-5 flex flex-col justify-center"
        >
          <div className="w-full max-w-md mx-auto bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl border border-white dark:border-slate-800/80 p-8 sm:p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <div className="space-y-3 mb-8 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 text-xs font-bold w-fit">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Enterprise SaaS Platform</span>
              </div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                Welcome back
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Enter your credentials to access your institute portal.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              {error && (
                <div className="p-3 text-xs font-medium bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50 rounded-xl">
                  {error}
                </div>
              )}

              {/* Email field */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wide uppercase px-1">
                  Corporate Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    required
                    type="email"
                    placeholder="name@institute.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-11 pr-4 py-6 rounded-2xl border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus-visible:ring-2 focus-visible:ring-blue-500 transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center px-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 tracking-wide uppercase">
                    Security Key
                  </label>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                    Forgot Password?
                  </span>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-11 pr-11 py-6 rounded-2xl border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <div className="flex items-center gap-2.5 px-1 py-1">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-800 text-blue-600 focus:ring-blue-500 w-4 h-4 cursor-pointer"
                />
                <label htmlFor="remember" className="text-xs font-medium text-slate-500 dark:text-slate-400 cursor-pointer select-none">
                  Keep me secure on this workstation
                </label>
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full py-6 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 group transition-all"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Sign In to Dashboard
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
              <span className="text-xs text-slate-400 dark:text-slate-500">
                Unauthorized access is strictly monitored and recorded.
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Nice-inspired AI banner block with 3D elements (7 cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7 h-[600px] w-full bg-gradient-to-br from-[#e0ebf9] via-[#f2f7fc] to-[#dae7f8] dark:from-slate-900 dark:via-slate-900/60 dark:to-slate-900/40 rounded-[3rem] p-12 relative overflow-hidden flex flex-col justify-between shadow-[inset_0_1px_3px_rgba(255,255,255,0.7)]"
        >
          {/* Abstract Grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

          {/* Top visual Badge */}
          <div className="flex justify-between items-start z-10">
            <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md px-4 py-2 rounded-full border border-white dark:border-slate-700/50 shadow-sm text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
              Real-Time Workflows Online
            </div>
          </div>

          {/* Central Hero Headline text */}
          <div className="space-y-6 max-w-xl z-10">
            <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-[1.08] text-slate-950 dark:text-white">
              AI Automation <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                Platform
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
              Empower tuition centers, academies, and art institutes with event-driven student tracking, predictive risk analysis, and automated workflows.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <Button className="bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-950 font-bold px-7 py-6 rounded-full shadow-lg flex items-center gap-2">
                View Live Demo
              </Button>
              <Button variant="outline" className="bg-white/85 hover:bg-white border-none text-slate-900 font-bold px-7 py-6 rounded-full shadow-sm">
                Request a Quote
              </Button>
            </div>
          </div>

          {/* 3D Glassmorphic Floating Cards & Professional Avatars (Direct NICE layout reference) */}
          <div className="absolute right-0 bottom-0 top-0 w-1/2 hidden md:block select-none pointer-events-none">
            {/* Avatar Circle Container 1 */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute top-[12%] right-[10%] w-[180px] h-[180px] rounded-full border-8 border-white/60 dark:border-slate-800/60 overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop" 
                alt="Support Agent" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Bubble Overlay 1 */}
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-[35%] right-[2%] bg-white/95 dark:bg-slate-800/95 backdrop-blur border border-slate-100 dark:border-slate-700/80 px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-2.5 max-w-[170px]"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Call from anywhere</span>
            </motion.div>

            {/* Avatar Circle Container 2 */}
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[8%] right-[16%] w-[190px] h-[190px] rounded-full border-8 border-white/60 dark:border-slate-800/60 overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop" 
                alt="Workspace leader" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Bubble Overlay 2 */}
            <motion.div 
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute bottom-[28%] right-[22%] bg-slate-900/95 dark:bg-blue-900/95 backdrop-blur px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-white"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
              <span className="text-xs font-bold tracking-tight">Create a NICE world</span>
            </motion.div>
          </div>

          {/* Subtle branding anchor */}
          <div className="z-10 text-xs font-bold text-slate-400 tracking-wider uppercase">
            POWERED BY INTELLIFLOW ENGINE
          </div>
        </motion.div>

      </main>

      {/* 3. FOOTER */}
      <footer className="w-full py-6 text-center border-t border-slate-100 dark:border-slate-900 mt-auto text-xs text-slate-400">
        &copy; {new Date().getFullYear()} IntelliFlow Inc. All rights reserved. &middot; Privacy Policy &middot; Security Guidelines
      </footer>
    </div>
  );
}
