"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

function AccordionItem({ question, answer, isOpen, onClick }: AccordionItemProps) {
  return (
    <div className="border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden glass-panel">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center p-5 text-left text-sm font-bold text-gray-900 dark:text-white transition-colors hover:text-primary dark:hover:text-accent"
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 dark:text-gray-500 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-primary dark:text-accent" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <div className="p-5 pt-0 text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed border-t border-gray-50 dark:border-gray-900">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Is the app free?",
      answer: "Yes! Tasbih is 100% free to download and use. There are no hidden fees, paid upgrades, or premium subscriptions. All features are accessible right away.",
    },
    {
      question: "Does it work offline?",
      answer: "Absolutely. The application is built offline-first. All your daily goals, custom dhikr items, and statistics are stored locally on your device, meaning you don't need a cellular connection to read or count.",
    },
    {
      question: "Is my data private?",
      answer: "Yes, we prioritize your privacy. The app doesn't upload your progress or history logs to any cloud servers. Everything is stored locally on your physical device memory storage.",
    },
    {
      question: "Can I create custom Dhikr?",
      answer: "Yes, you can easily add custom phrases, prayers, and goals inside the app. You can set personal limits (e.g. 100 or 1000) and track them just like the default lists.",
    },
    {
      question: "Does it support Bangla?",
      answer: "Yes, Tasbih has native translations for both English and Bangla. It includes the original Arabic scripts, Bangla translations, and transliterations to help you recite correctly.",
    },
    {
      question: "Is Dark Mode available?",
      answer: "Yes, the app has a premium dark theme designed specifically to reduce eye strains during nighttime prayers, tahajjud times, or inside low-light masjid contexts.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-gray-50 dark:bg-[#091a13] transition-colors duration-300 relative overflow-hidden">
      {/* Background SVG pattern decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.03] islamic-pattern" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-primary dark:text-accent font-sans">
            Have Questions?
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 font-sans">
            Here are the answers to the questions most commonly asked by our community.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <AccordionItem
              key={idx}
              question={faq.question}
              answer={faq.answer}
              isOpen={idx === openIndex}
              onClick={() => setOpenIndex(idx === openIndex ? null : idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
