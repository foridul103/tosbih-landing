import Link from "next/link";
import Image from "next/image";
import { Mail, Shield, Scale, HelpCircle, PhoneCall, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-50 dark:bg-bg-dark border-t border-gray-100 dark:border-gray-800 transition-colors duration-300 pt-16 pb-8 overflow-hidden">
      {/* Background SVG Decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.03] islamic-pattern" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo & About */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2.5">
              <div className="relative w-7 h-7 rounded-lg overflow-hidden border border-primary/20 dark:border-accent/30 shadow-sm">
                <Image
                  src="/logo.jpg"
                  alt="Tasbih App Logo"
                  fill
                  sizes="28px"
                  className="object-cover"
                />
              </div>
              <span className="text-lg font-bold tracking-wider text-primary dark:text-accent font-sans">
                TASBIH
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm max-w-sm leading-relaxed">
              Tasbih is a premium, minimal, and peaceful digital Islamic companion app. Built with devotion to help Muslims around the world easily track their daily Dhikr, achieve goals, and build consistency.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 pt-2">
              <Mail className="w-4 h-4 text-primary dark:text-accent" />
              <a href="mailto:support@tasbihapp.com" className="hover:underline">
                support@tasbihapp.com
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Resources
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/#features" className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-accent transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#screenshots" className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-accent transition-colors">
                  Screenshots
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/delete-account" className="text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors">
                  Delete Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal and Support */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Legal & Support
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/privacy" className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-accent transition-colors">
                  <Shield className="w-4 h-4" />
                  <span>Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/terms" className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-accent transition-colors">
                  <Scale className="w-4 h-4" />
                  <span>Terms & Conditions</span>
                </Link>
              </li>
              <li>
                <Link href="/support" className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-accent transition-colors">
                  <HelpCircle className="w-4 h-4" />
                  <span>Support Center</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-accent transition-colors">
                  <PhoneCall className="w-4 h-4" />
                  <span>Contact Us</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-800 my-8" />

        {/* Copyright and signature */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <p>© {currentYear} Tasbih App. All rights reserved.</p>
          <p className="flex items-center space-x-1 mt-2 sm:mt-0">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
            <span>for the Ummah.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
