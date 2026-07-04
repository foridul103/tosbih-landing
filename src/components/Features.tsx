"use client";

import { motion } from "framer-motion";
import {
  Fingerprint,
  Target,
  BookOpen,
  LineChart,
  Bell,
  PlusCircle,
  Moon,
  WifiOff,
  Languages,
  Sparkles
} from "lucide-react";

export default function Features() {
  const featuresList = [
    {
      title: "Digital Tasbih Counter",
      description: "Experience tactile, physical-feeling counter taps with sound, haptics, and custom configurations.",
      icon: Fingerprint,
    },
    {
      title: "Daily Dhikr Goal",
      description: "Define targets for morning, evening, and bedtime Dhikr. Stay consistent with visual status trackers.",
      icon: Target,
    },
    {
      title: "Dhikr Library",
      description: "Access a rich collection of authentic Duas and Dhikr sourced from Quran and Sunnah, with translations.",
      icon: BookOpen,
    },
    {
      title: "Statistics & Progress",
      description: "Visualize your journey with detailed weekly and monthly graphs. Never lose your streak.",
      icon: LineChart,
    },
    {
      title: "Daily Reminder",
      description: "Get gentle, custom-scheduled notifications so you never forget to remember your Creator.",
      icon: Bell,
    },
    {
      title: "Custom Dhikr",
      description: "Easily add your own customized wazifas, dhikr phrases, and targets to your personal list.",
      icon: PlusCircle,
    },
    {
      title: "Dark Mode",
      description: "A gorgeous dark theme tailored for night time reflection and reciting, reducing eye strain.",
      icon: Moon,
    },
    {
      title: "Offline Support",
      description: "Fully operational offline. Your counters and logs sync locally without requiring internet access.",
      icon: WifiOff,
    },
    {
      title: "Bangla & English",
      description: "Complete localized support in both Bangla and English. Read translations and transliterations seamlessly.",
      icon: Languages,
    },
    {
      title: "Beautiful Animations",
      description: "Immersive fluid layouts, smooth transitions, and premium micro-interactions to ease the mind.",
      icon: Sparkles,
    },
  ];

  return (
    <section id="features" className="py-24 bg-white dark:bg-bg-dark transition-colors duration-300 relative overflow-hidden">
      {/* Background SVG decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.03] islamic-pattern" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-primary dark:text-accent font-sans"
          >
            App Features
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            Crafted for a Peaceful Dhikr Experience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base text-gray-500 dark:text-gray-400 font-sans"
          >
            Every details is designed to minimize distractions and help you build a deeper spiritual connection.
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -8 }}
                className="glass-panel p-6 rounded-[24px] hover-gold-glow flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Icon Box */}
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <Icon className="w-6 h-6" />
                  </div>
                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
