import Image from "next/image";
import { Sparkles, Star } from "lucide-react";

export default function Download() {
  return (
    <section id="download" className="py-24 bg-white dark:bg-bg-dark transition-colors duration-300 relative overflow-hidden">
      {/* Background SVG pattern decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.03] islamic-pattern" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-[36px] bg-gradient-to-br from-secondary via-[#0d2a1d] to-bg-dark p-8 sm:p-16 text-center space-y-8 overflow-hidden border border-emerald-920/20 shadow-2xl dark:border-accent/10">
          
          {/* Inner floating light blur decorative */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

          {/* Floating SVGs */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            <svg className="absolute top-10 left-10 w-16 h-16 text-accent animate-float" viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 5L61.2 28.8L85 15L71.2 38.8L95 50L71.2 61.2L85 85L61.2 71.2L50 95L38.8 71.2L15 85L28.8 61.2L5 50L28.8 38.8L15 15L38.8 28.8Z" />
            </svg>
            <svg className="absolute bottom-10 right-10 w-20 h-20 text-primary animate-float-delayed" viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 5L61.2 28.8L85 15L71.2 38.8L95 50L71.2 61.2L85 85L61.2 71.2L50 95L38.8 71.2L15 85L28.8 61.2L5 50L28.8 38.8L15 15L38.8 28.8Z" />
            </svg>
          </div>

          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            {/* Tiny stars */}
            <div className="flex justify-center space-x-1">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="w-5 h-5 text-accent fill-accent" />
              ))}
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Download Tasbih Today
            </h2>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-gray-300 font-sans leading-relaxed">
              Start building a consistent Dhikr routine. Strengthen your connection with Allah everyday through a beautiful, simple, and completely ad-free experience.
            </p>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              {/* Google Play Store Badge Button */}
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-[1.03] transition-all duration-300 active:scale-[0.98] focus:outline-none"
              >
                <Image
                  src="/google-play-badge.png"
                  alt="Get it on Google Play"
                  width={200}
                  height={59}
                  className="h-[59px] w-auto object-contain"
                />
              </a>
            </div>

            {/* App requirements subtext */}
            <div className="flex items-center justify-center space-x-2 text-xs text-gray-400 font-sans pt-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>Compatible with Android 8.0+ & iOS 14.0+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
