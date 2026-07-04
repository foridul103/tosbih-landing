"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <main className="min-h-screen pt-28 pb-20 bg-gray-50 dark:bg-bg-dark transition-colors duration-300 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.02] islamic-pattern" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Page title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-primary dark:text-accent font-sans">
            Get In Touch
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            We&apos;d Love to Hear From You
          </h1>
          <p className="text-base text-gray-500 dark:text-gray-400 font-sans">
            Have feature suggestions, bug reports, or partnership opportunities? Reach out to us.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Info cards column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="glass-panel p-8 rounded-[32px] space-y-6 flex-1 flex flex-col justify-center">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200">Email Address</h3>
                    <a href="mailto:support@tasbihapp.com" className="text-xs text-gray-500 dark:text-gray-400 hover:underline font-sans">
                      support@tasbihapp.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200">Phone Support</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-sans">
                      +1 (234) 567-890 (Toll-Free)
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200">Our Location</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                      Islamic App Labs Inc. <br />
                      Dakar, Senegal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form card column */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-[32px]">
              {isSent ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Message Sent Successfully!</h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-sans max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out to us. Our support team will review your message and reply via email within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="mt-6 px-6 py-2.5 rounded-2xl border border-primary dark:border-accent text-primary dark:text-accent text-xs font-bold transition-colors hover:bg-primary/5 dark:hover:bg-accent/5"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Send us a Message
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ahmed Khan"
                        className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-800 text-sm focus:outline-none focus:border-primary dark:focus:border-accent transition-colors font-sans text-gray-900 dark:text-white"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ahmed@example.com"
                        className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-800 text-sm focus:outline-none focus:border-primary dark:focus:border-accent transition-colors font-sans text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Suggestion/Bug Report..."
                      className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-800 text-sm focus:outline-none focus:border-primary dark:focus:border-accent transition-colors font-sans text-gray-900 dark:text-white"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Type your message here..."
                      className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-800 text-sm focus:outline-none focus:border-primary dark:focus:border-accent transition-colors font-sans resize-none text-gray-900 dark:text-white"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white font-bold text-sm transition-all flex items-center justify-center space-x-2 disabled:opacity-50 dark:from-accent dark:to-amber-600 dark:text-bg-dark"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white dark:border-bg-dark border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
