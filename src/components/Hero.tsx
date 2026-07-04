"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ShieldCheck, Heart, Sparkles, Smartphone, Volume2, Moon } from "lucide-react";

export default function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [tapCount, setTapCount] = useState(0);

  const incrementCounter = () => {
    if (tapCount < 33) {
      setTapCount(tapCount + 1);
    } else {
      setTapCount(0); // Reset to 0 after 33 for demonstration
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-20 flex items-center justify-center overflow-hidden bg-gradient-to-b from-emerald-50/50 via-white to-gray-50/30 dark:from-bg-dark dark:via-[#091a13] dark:to-bg-dark transition-colors duration-300"
    >
      {/* Dynamic Animated Islamic Pattern Background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] islamic-pattern" />

      {/* Floating Islamic Geometric Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Element 1: Star */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-24 left-[10%] text-primary/10 dark:text-accent/10 w-24 h-24"
        >
          <svg viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 5L61.2 28.8L85 15L71.2 38.8L95 50L71.2 61.2L85 85L61.2 71.2L50 95L38.8 71.2L15 85L28.8 61.2L5 50L28.8 38.8L15 15L38.8 28.8Z" />
          </svg>
        </motion.div>

        {/* Element 2: Octagram */}
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-24 right-[8%] text-accent/10 dark:text-primary/10 w-36 h-36"
        >
          <svg viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 L65 15 L85 15 L85 35 L100 50 L85 65 L85 85 L65 85 L50 100 L35 85 L15 85 L15 65 L0 50 L15 35 L15 15 L35 15 Z" />
          </svg>
        </motion.div>

        {/* Floating Circle Lights */}
        <div className="absolute top-[20%] right-[30%] w-96 h-96 bg-primary/5 dark:bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[20%] left-[20%] w-80 h-80 bg-accent/5 dark:bg-primary/5 rounded-full blur-[90px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-8">
            {/* Animated Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel border border-primary/20 dark:border-accent/20 bg-primary/5 dark:bg-accent/5"
            >
              <Sparkles className="w-4 h-4 text-primary dark:text-accent animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-wider text-primary dark:text-accent font-sans">
                100% Free & Ad-Free App
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
                Strengthen Your <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-primary via-emerald-600 to-primary-dark dark:from-accent dark:via-amber-400 dark:to-yellow-500 bg-clip-text text-transparent">
                  Daily Dhikr
                </span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
                A beautiful, premium, and minimal Islamic Tasbih app designed to help you remember Allah every day. Track your progress, build habits, and find peace.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              {/* Google Play Store Badge */}
              <a
                href="#download"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="hover:scale-[1.03] transition-all duration-300 active:scale-[0.98] focus:outline-none"
              >
                <Image
                  src="/google-play-badge.png"
                  alt="Get it on Google Play"
                  width={180}
                  height={53}
                  className="h-[53px] w-auto object-contain"
                  priority
                />
              </a>

              {/* Watch Preview button */}
              <button
                onClick={() => setIsVideoOpen(true)}
                className="flex items-center space-x-2 px-6 py-3.5 rounded-2xl glass-panel text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-accent font-medium transition-all duration-300 hover:-translate-y-0.5 hover-gold-glow"
              >
                <Play className="w-5 h-5 fill-current text-primary dark:text-accent" />
                <span>Watch Preview</span>
              </button>
            </motion.div>

            {/* Badges / Micro-statistics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center justify-center lg:justify-start space-x-6 pt-4 text-xs font-medium text-gray-500 dark:text-gray-400"
            >
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-primary dark:text-accent" />
                <span>Secure & Ad-Free</span>
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-700" />
              <span className="flex items-center space-x-1">
                <Heart className="w-4 h-4 text-rose-500" />
                <span>Privacy-First</span>
              </span>
            </motion.div>
          </div>

          {/* Right Mobile Mockup Column */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Phone Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[290px] sm:w-[320px] h-[580px] sm:h-[640px] rounded-[48px] border-[12px] border-gray-900 bg-gray-950 shadow-2xl overflow-hidden flex flex-col justify-between group"
            >
              {/* Camera Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-40 flex items-center justify-center">
                <div className="w-3 h-3 bg-gray-800 rounded-full mr-2" />
                <div className="w-8 h-1 bg-gray-800 rounded-full" />
              </div>

              {/* Status Bar */}
              <div className="h-10 px-6 pt-4 flex items-center justify-between text-[11px] font-semibold text-gray-500 dark:text-gray-400 select-none z-30 bg-bg-light dark:bg-bg-dark transition-colors">
                <span>05:30</span>
                <div className="flex items-center space-x-1.5">
                  <Smartphone className="w-3.5 h-3.5" />
                  <div className="w-4.5 h-2.5 border border-current rounded-sm relative">
                    <div className="absolute inset-px bg-current rounded-xs" />
                  </div>
                </div>
              </div>

              {/* Inside Screen Content */}
              <div className="flex-1 bg-bg-light dark:bg-bg-dark transition-colors px-5 pt-3 pb-4 flex flex-col justify-between select-none relative overflow-hidden z-20">
                {/* SVG background pattern inside phone */}
                <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04] islamic-pattern pointer-events-none" />

                {/* Dashboard Header */}
                <div className="flex justify-between items-center relative z-10">
                  <div>
                    <p className="text-[10px] text-gray-400 font-semibold tracking-wider font-sans">WELCOME BACK</p>
                    <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 flex items-center">
                      Assalamu Alaikum
                      <Sparkles className="w-3 h-3 text-accent ml-1" />
                    </h3>
                  </div>
                  <div className="relative w-7 h-7 rounded-full overflow-hidden border border-emerald-500/20 dark:border-accent/20">
                    <Image
                      src="/logo.jpg"
                      alt="App Logo"
                      fill
                      sizes="28px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Main Counter UI Card */}
                <div className="glass-panel rounded-3xl p-5 flex flex-col items-center justify-center space-y-4 my-auto relative z-10">
                  <div className="text-center">
                    <span className="text-[10px] font-bold text-primary dark:text-accent tracking-widest uppercase font-sans">
                      ACTIVE DHIKR
                    </span>
                    <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100 mt-0.5">
                      SubhanAllah
                    </h4>
                  </div>

                  {/* Circular Bead Counter */}
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    {/* Bead circle outer rings */}
                    <div className="absolute inset-0 border-4 border-dashed border-primary/20 dark:border-accent/20 rounded-full animate-[spin_60s_linear_infinite]" />
                    <div className="absolute inset-2 border-2 border-emerald-500/10 dark:border-amber-500/10 rounded-full" />
                    
                    {/* Big interactive tap button */}
                    <button
                      onClick={incrementCounter}
                      className="absolute inset-4 rounded-full bg-gradient-to-br from-white to-gray-50 dark:from-emerald-950 dark:to-bg-dark shadow-lg border border-primary/20 dark:border-accent/20 flex flex-col items-center justify-center active:scale-95 transition-all duration-150 group/btn"
                    >
                      {/* Counter Number */}
                      <span className="text-3xl font-extrabold text-primary dark:text-accent font-sans">
                        {tapCount}
                      </span>
                      <span className="text-[9px] text-gray-400 font-semibold tracking-widest uppercase mt-0.5 font-sans">
                        TAP ME
                      </span>
                      
                      {/* Floating waves */}
                      <span className="absolute inset-0 rounded-full bg-primary/5 dark:bg-accent/5 opacity-0 group-active/btn:opacity-100 group-active/btn:scale-110 transition-all duration-300" />
                    </button>
                  </div>

                  <div className="flex justify-between w-full text-[10px] text-gray-500 dark:text-gray-400 px-2 font-medium">
                    <span>Target: 33</span>
                    <span>Daily: 128 / 300</span>
                  </div>
                </div>

                {/* Micro App Tools inside phone */}
                <div className="grid grid-cols-2 gap-2 mt-2 relative z-10">
                  <div className="p-3 rounded-2xl glass-panel flex items-center space-x-2">
                    <Volume2 className="w-3.5 h-3.5 text-primary dark:text-accent" />
                    <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">Vibration</span>
                  </div>
                  <div className="p-3 rounded-2xl glass-panel flex items-center space-x-2">
                    <Moon className="w-3.5 h-3.5 text-primary dark:text-accent" />
                    <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">Silent Mode</span>
                  </div>
                </div>

                {/* App Navigation mock */}
                <div className="h-12 border-t border-gray-100 dark:border-gray-800 flex items-center justify-around text-gray-400 relative z-10 pt-2">
                  <span className="text-primary dark:text-accent text-[9px] font-bold flex flex-col items-center">
                    🏠
                    <span>Home</span>
                  </span>
                  <span className="text-[9px] font-bold flex flex-col items-center hover:text-gray-600">
                    📖
                    <span>Library</span>
                  </span>
                  <span className="text-[9px] font-bold flex flex-col items-center hover:text-gray-600">
                    📈
                    <span>Stats</span>
                  </span>
                  <span className="text-[9px] font-bold flex flex-col items-center hover:text-gray-600">
                    ⚙️
                    <span>Settings</span>
                  </span>
                </div>
              </div>

              {/* Bottom bar indicator */}
              <div className="h-5 flex items-center justify-center bg-bg-light dark:bg-bg-dark transition-colors pb-1 z-30">
                <div className="w-28 h-1 bg-gray-300 dark:bg-gray-700 rounded-full" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Video Preview Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-gray-900 rounded-[32px] overflow-hidden shadow-2xl border border-gray-800"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                aria-label="Close Preview"
              >
                ✕
              </button>

              {/* Aspect Ratio Box */}
              <div className="aspect-video w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-emerald-950 to-gray-950">
                <svg
                  className="w-16 h-16 text-accent mb-4 animate-bounce"
                  viewBox="0 0 100 100"
                  fill="currentColor"
                >
                  <path d="M50 5L61.2 28.8L85 15L71.2 38.8L95 50L71.2 61.2L85 85L61.2 71.2L50 95L38.8 71.2L15 85L28.8 61.2L5 50L28.8 38.8L15 15L38.8 28.8Z" />
                </svg>
                <h3 className="text-2xl font-bold text-white mb-2">Tasbih App Walkthrough</h3>
                <p className="text-gray-400 max-w-md text-sm font-sans leading-relaxed">
                  This is a placeholder for the official Tasbih App preview video. Discover how you can easily keep track of your daily Dhikr, customise targets, and set daily reminders.
                </p>
                <button
                  onClick={() => setIsVideoOpen(false)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-accent hover:bg-yellow-500 text-bg-dark font-semibold text-sm transition-colors"
                >
                  Close Walkthrough
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
