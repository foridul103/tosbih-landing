"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Layout, Smartphone, BarChart2, Settings as SettingsIcon, ChevronLeft, ChevronRight } from "lucide-react";

export default function Screenshots() {
  const [activeTab, setActiveTab] = useState(0);

  const screens = [
    {
      id: "home",
      name: "Home",
      title: "App Dashboard",
      description: "Quickly view your active Dhikr list, track your daily targets, and check your current streak progress in Bangla.",
      icon: Layout,
      image: "/screen-home.png",
    },
    {
      id: "counter",
      name: "Counter",
      title: "Interactive Counter",
      description: "A peaceful, distraction-free screen built for Dhikr. Tap anywhere to count with customizable vibrations.",
      icon: Smartphone,
      image: "/screen-counter.png",
    },
    {
      id: "statistics",
      name: "Statistics",
      title: "Progress Statistics",
      description: "Beautiful history charts of your recitations. Analyze logs to maintain daily consistency and streaks.",
      icon: BarChart2,
      image: "/screen-statistics.png",
    },
    {
      id: "settings",
      name: "Settings",
      title: "Custom Settings",
      description: "Fine-tune sound preferences, select haptic vibration feedbacks, and choose interface language.",
      icon: SettingsIcon,
      image: "/screen-settings.png",
    },
  ];

  const handleNext = () => {
    setActiveTab((prev) => (prev + 1) % screens.length);
  };

  const handlePrev = () => {
    setActiveTab((prev) => (prev - 1 + screens.length) % screens.length);
  };

  return (
    <section id="screenshots" className="py-24 bg-gray-50 dark:bg-[#091a13] transition-colors duration-300 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.03] islamic-pattern" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-primary dark:text-accent font-sans">
            App Walkthrough
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Explore the Beautiful Interface
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 font-sans">
            Take a look at the screens crafted to optimize your focus and spiritual consistency.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Tabs Selector list */}
          <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
            <div className="hidden lg:block space-y-2">
              {screens.map((screen, index) => {
                const Icon = screen.icon;
                const isActive = index === activeTab;
                return (
                  <button
                    key={screen.id}
                    onClick={() => setActiveTab(index)}
                    className={`w-full text-left p-5 rounded-[24px] border transition-all duration-300 flex items-center space-x-4 ${
                      isActive
                        ? "glass-panel bg-white dark:bg-bg-dark border-primary dark:border-accent shadow-md translate-x-2"
                        : "bg-transparent border-transparent hover:bg-white/40 dark:hover:bg-white/5"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isActive ? "bg-primary dark:bg-accent text-white dark:text-bg-dark" : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className={`text-sm font-bold transition-colors ${isActive ? "text-primary dark:text-accent" : "text-gray-700 dark:text-gray-300"}`}>
                        {screen.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-sans mt-0.5 leading-relaxed">
                        {screen.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Mobile descriptive text */}
            <div className="lg:hidden text-center space-y-2 px-4">
              <h3 className="text-xl font-bold text-primary dark:text-accent">
                {screens[activeTab].title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                {screens[activeTab].description}
              </p>
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-center lg:justify-start space-x-3 pt-4">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:text-primary dark:hover:text-accent hover:border-primary dark:hover:border-accent transition-all active:scale-95"
                aria-label="Previous Screenshot"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:text-primary dark:hover:text-accent hover:border-primary dark:hover:border-accent transition-all active:scale-95"
                aria-label="Next Screenshot"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Phone mockup viewport displaying actual app screenshots */}
          <div className="lg:col-span-7 flex justify-center order-1 lg:order-2">
            <div className="relative w-[280px] sm:w-[300px] h-[580px] sm:h-[620px] rounded-[44px] border-[10px] border-gray-900 bg-gray-950 shadow-2xl overflow-hidden flex flex-col justify-between">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-gray-900 rounded-b-xl z-40" />

              {/* Main screen area with slide fade transitions */}
              <div className="flex-1 bg-bg-light dark:bg-bg-dark transition-colors overflow-hidden relative z-20 h-full w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="h-full w-full relative"
                  >
                    <Image
                      src={screens[activeTab].image}
                      alt={screens[activeTab].title}
                      fill
                      sizes="(max-width: 640px) 280px, 300px"
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
