"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Ahmed Rayhan",
      role: "Daily Reciter",
      avatar: "AR",
      rating: 5,
      comment: "This is the best Tasbih app I've ever used. The interface is so clean, and there are absolutely no ads to disturb my peace.",
    },
    {
      name: "Sabrina Yasmin",
      role: "Quran Student",
      avatar: "SY",
      rating: 5,
      comment: "Simple, beautiful and peaceful. The haptic feedback vibration feels very natural, just like holding a real physical subha bead chain.",
    },
    {
      name: "Muhammad Khan",
      role: "Community Member",
      avatar: "MK",
      rating: 5,
      comment: "Perfect for daily Dhikr. I love the statistics page which helps me keep track of my habits and streaks. The dark mode is beautiful.",
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-bg-dark transition-colors duration-300 relative overflow-hidden">
      {/* Background SVG pattern decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.03] islamic-pattern" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-primary dark:text-accent font-sans">
            User Reviews
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Loved by the Ummah
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 font-sans">
            Hear from Muslims who use Tasbih to ease their daily spiritual journeys.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-[28px] hover-gold-glow flex flex-col justify-between"
            >
              {/* Star Rating */}
              <div className="space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                  ))}
                </div>
                {/* Review Text */}
                <p className="text-sm italic text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
                  &quot;{review.comment}&quot;
                </p>
              </div>

              {/* User Bio Footer */}
              <div className="flex items-center space-x-3 pt-6 border-t border-gray-100 dark:border-gray-800 mt-6">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 dark:bg-accent/10 border border-primary/20 dark:border-accent/20 flex items-center justify-center font-bold text-xs text-primary dark:text-accent">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                    {review.name}
                  </h4>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 font-sans">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
