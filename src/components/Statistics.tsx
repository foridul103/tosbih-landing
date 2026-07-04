"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Download, Users, HeartHandshake, Star } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
}

function Counter({ value, suffix = "", decimals = 0 }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    const start = 0;
    const end = value;
    const duration = 2000; // ms
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad formula
      const easeProgress = progress * (2 - progress);
      const current = start + easeProgress * (end - start);

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-sans font-extrabold tracking-tight text-3xl sm:text-4xl text-gray-900 dark:text-white">
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const stats = [
    {
      title: "Downloads",
      value: 100,
      suffix: "K+",
      icon: Download,
    },
    {
      title: "Active Users",
      value: 50,
      suffix: "K+",
      icon: Users,
    },
    {
      title: "Daily Dhikr Count",
      value: 1.2,
      suffix: "M+",
      decimals: 1,
      icon: HeartHandshake,
    },
    {
      title: "Average Rating",
      value: 4.9,
      suffix: " ★",
      decimals: 1,
      icon: Star,
    },
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-[#091a13] transition-colors duration-300 relative overflow-hidden">
      {/* Background SVG pattern decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.03] islamic-pattern" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel p-6 sm:p-8 rounded-[28px] text-center space-y-4 hover:shadow-lg hover:border-primary/30 dark:hover:border-accent/30 transition-all duration-300"
              >
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center mx-auto">
                  <Icon className="w-5 h-5" />
                </div>
                {/* Numbers and descriptions */}
                <div className="flex flex-col space-y-1">
                  <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                  <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest font-sans">
                    {stat.title}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
