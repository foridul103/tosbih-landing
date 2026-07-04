"use client";

import { motion } from "framer-motion";
import {
  Compass,
  CheckCircle,
  Zap,
  Lock,
  Smile,
  Palette,
  EyeOff,
  Wifi
} from "lucide-react";

export default function WhyChoose() {
  const points = [
    {
      title: "Clean Design",
      description: "Carefully designed layouts with generous whitespaces and elegant gold details to keep you relaxed.",
      icon: Compass,
    },
    {
      title: "No Ads",
      description: "Absolutely 100% free of ads. No interruptions or annoying banners during your sacred time of remembrance.",
      icon: EyeOff,
    },
    {
      title: "Fast Performance",
      description: "Super lightweight codebase. Opens instantly and uses minimal battery and memory resource cycles.",
      icon: Zap,
    },
    {
      title: "Offline First",
      description: "Works anywhere in the world without an active internet connection. Perfect for travels or remote areas.",
      icon: Wifi,
    },
    {
      title: "Privacy Focused",
      description: "No data collections, tracking cookies, or cloud requirements. Your dhikrs are saved locally on your device.",
      icon: Lock,
    },
    {
      title: "Easy to Use",
      description: "Intuitive user interface built for all age groups. Tap anywhere to count, customize easily in seconds.",
      icon: Smile,
    },
    {
      title: "Beautiful Interface",
      description: "Stunning minimalist design language incorporating rich emerald green, peaceful dark themes, and accents.",
      icon: Palette,
    },
    {
      title: "Islamic Inspired",
      description: "Every icon, geometric shape, and flow is created to honour classical Islamic art style elements.",
      icon: CheckCircle,
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-bg-dark transition-colors duration-300 relative overflow-hidden">
      {/* Subtle background stars */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.04] islamic-pattern" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-primary dark:text-accent font-sans">
            Our Standards
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Why Muslims Choose Tasbih
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 font-sans">
            We focus on creating a respectful, distraction-free environment to assist your worship.
          </p>
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point, idx) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="text-center space-y-3 p-4 rounded-3xl hover:bg-gray-50/50 dark:hover:bg-white/5 transition-all duration-300"
              >
                {/* Icon box */}
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center mx-auto transition-transform duration-300 hover:rotate-12">
                  <Icon className="w-6 h-6" />
                </div>
                {/* Title & Content */}
                <h3 className="text-base font-bold text-gray-900 dark:text-white">
                  {point.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
