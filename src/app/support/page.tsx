import { Metadata } from "next";
import Link from "next/link";
import { BookOpen, AlertCircle, Compass, HelpCircle, PhoneCall } from "lucide-react";

export const metadata: Metadata = {
  title: "Support Center - Tasbih",
  description: "Get support and troubleshooting instructions for the Tasbih mobile application.",
};

export default function Support() {
  const topics = [
    {
      title: "App Basics",
      description: "Learn how to use the digital subha, count dhikr, reset cycles, and enable sound alerts.",
      icon: Compass,
      articles: [
        "How to start a new Dhikr session",
        "Changing audio and volume outputs",
        "Resetting the count back to zero",
      ]
    },
    {
      title: "Goals & Streaks",
      description: "Manage targets for morning/bedtime Dhikr, and understand streak configurations.",
      icon: BookOpen,
      articles: [
        "Setting custom daily dhikr targets",
        "How streak counts are calculated",
        "What happens when I miss a day?",
      ]
    },
    {
      title: "Troubleshooting",
      description: "Solve issues with vibration feedbacks, notifications, or local databases.",
      icon: AlertCircle,
      articles: [
        "Why is vibration (haptic) not working?",
        "Fixing delayed alarm reminders",
        "Restoring lost historical logs",
      ]
    }
  ];

  return (
    <main className="min-h-screen pt-28 pb-20 bg-gray-50 dark:bg-bg-dark transition-colors duration-300 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.02] islamic-pattern" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-primary dark:text-accent font-sans">
            Support Center
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            How Can We Assist You?
          </h1>
          <p className="text-base text-gray-500 dark:text-gray-400 font-sans">
            Browse through help topics below, or reach out to our support team directly.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <div key={topic.title} className="glass-panel p-8 rounded-[32px] space-y-6 flex flex-col justify-between hover-gold-glow">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">{topic.title}</h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                    {topic.description}
                  </p>
                </div>
                
                {/* Simulated Article Links */}
                <ul className="space-y-2 border-t border-gray-100 dark:border-gray-800 pt-4 text-xs font-sans">
                  {topic.articles.map((art) => (
                    <li key={art}>
                      <span className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-accent cursor-pointer transition-colors block py-0.5">
                        📄 {art}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="glass-panel p-8 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Still Need Assistance?</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-sans mt-0.5">
                Our support agents are available to help you troubleshoot directly.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-bold text-xs transition-all flex items-center space-x-2 dark:from-accent dark:to-amber-600 dark:text-bg-dark shrink-0"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Contact Support</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
