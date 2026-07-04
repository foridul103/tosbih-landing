"use client";

import { useState } from "react";
import { Trash2, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function DeleteAccount() {
  const [email, setEmail] = useState("");
  const [confirmation, setConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleDelete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmation) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsDone(true);
      setEmail("");
      setConfirmation(false);
    }, 1500);
  };

  return (
    <main className="min-h-screen pt-28 pb-20 bg-gray-50 dark:bg-bg-dark transition-colors duration-300 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.02] islamic-pattern" />

      <div className="max-w-xl mx-auto px-4 relative z-10">
        <div className="glass-panel p-8 sm:p-10 rounded-[32px] space-y-6">
          
          {isDone ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 dark:bg-accent/10 text-primary dark:text-accent flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Deletion Request Sent</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-sans leading-relaxed">
                Your request to delete account records associated with this email address has been successfully processed. We will email you a confirmation link to finalize the removal.
              </p>
            </div>
          ) : (
            <form onSubmit={handleDelete} className="space-y-6">
              <div className="flex items-center space-x-3 text-red-500">
                <Trash2 className="w-6 h-6 shrink-0" />
                <h1 className="text-2xl font-extrabold">Delete Account</h1>
              </div>

              {/* Warning Alert Box */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 flex items-start space-x-3 text-xs font-sans leading-relaxed">
                <AlertTriangle className="w-5 h-5 shrink-0 text-amber-500" />
                <div>
                  <strong className="block font-bold mb-0.5">Warning: Deletion is Permanent</strong>
                  <span>
                    Deleting your account will remove your historical dhikr records, daily streaks, customizable preferences, and library configurations permanently. This action cannot be undone.
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-bold text-gray-700 dark:text-gray-300">
                  Registered Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ahmed@example.com"
                  className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-800 text-sm focus:outline-none focus:border-red-500 dark:focus:border-red-500 transition-colors font-sans text-gray-900 dark:text-white"
                />
              </div>

              {/* Confirmation checkbox */}
              <label className="flex items-start space-x-3 text-xs text-gray-600 dark:text-gray-400 cursor-pointer select-none font-sans">
                <input
                  type="checkbox"
                  required
                  checked={confirmation}
                  onChange={(e) => setConfirmation(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded-sm accent-red-500 focus:ring-0"
                />
                <span>
                  I understand that this action is irreversible and all my synced database history logs will be destroyed.
                </span>
              </label>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting || !confirmation}
                className="w-full py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    <span>Request Account Deletion</span>
                  </>
                )}
              </button>
            </form>
          )}

        </div>
      </div>
    </main>
  );
}
