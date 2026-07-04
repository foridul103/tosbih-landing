"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: pathname === "/" ? "#home" : "/" },
    { name: "Features", href: pathname === "/" ? "#features" : "/#features" },
    { name: "Screenshots", href: pathname === "/" ? "#screenshots" : "/#screenshots" },
    { name: "FAQ", href: pathname === "/" ? "#faq" : "/#faq" },
    { name: "Contact", href: "/contact" },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-panel py-3 shadow-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-primary/20 dark:border-accent/30 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.jpg"
                alt="Tasbih App Logo"
                fill
                sizes="32px"
                className="object-cover"
                priority
              />
            </div>
            <span className="text-xl font-bold tracking-wider text-primary dark:text-accent font-sans">
              TASBIH
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="text-sm font-medium text-gray-700 hover:text-primary dark:text-gray-300 dark:hover:text-accent transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-xl glass-panel text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-accent transition-colors duration-200"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5 text-accent" />
                ) : (
                  <Moon className="w-5 h-5 text-primary" />
                )}
              </button>
            )}

            {/* CTA Button */}
            <Link
              href={pathname === "/" ? "#download" : "/#download"}
              onClick={() => handleLinkClick("#download")}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-medium text-sm transition-all duration-300 hover:shadow-md hover:shadow-primary/20 dark:from-accent dark:to-amber-600 dark:text-bg-dark dark:hover:from-amber-600 dark:hover:to-accent dark:hover:shadow-accent/20"
            >
              Download App
            </Link>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex md:hidden items-center space-x-2">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-xl glass-panel text-gray-700 dark:text-gray-300"
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5 text-accent" />
                ) : (
                  <Moon className="w-5 h-5 text-primary" />
                )}
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl glass-panel text-gray-700 dark:text-gray-300"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-panel border-t border-gray-100 dark:border-gray-800"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className="block px-3 py-2 rounded-xl text-base font-medium text-gray-700 hover:bg-primary/10 hover:text-primary dark:text-gray-300 dark:hover:bg-accent/10 dark:hover:text-accent transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2 px-3">
                <Link
                  href={pathname === "/" ? "#download" : "/#download"}
                  onClick={() => handleLinkClick("#download")}
                  className="block w-full py-3 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white text-center font-medium transition-all duration-300 dark:from-accent dark:to-amber-600 dark:text-bg-dark"
                >
                  Download App
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
