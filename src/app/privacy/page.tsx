import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Tasbih",
  description: "Read the Privacy Policy of the Tasbih mobile application. We prioritize your privacy and data security.",
};

export default function PrivacyPolicy() {
  const lastUpdated = "July 2026";

  return (
    <main className="min-h-screen pt-28 pb-20 bg-gray-50 dark:bg-bg-dark transition-colors duration-300 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.02] islamic-pattern" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel p-8 sm:p-12 rounded-[32px] space-y-8">
          <div className="space-y-2 border-b border-gray-100 dark:border-gray-800 pb-6">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              Privacy Policy
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans">
              Last updated: {lastUpdated}
            </p>
          </div>

          <div className="space-y-6 text-sm text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">1. Introduction</h2>
              <p>
                Welcome to Tasbih. Your privacy is critically important to us. This Privacy Policy explains how our mobile application handles user information. We do not collect, store, or share your personal data.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">2. Information Collection</h2>
              <p>
                <strong>Offline & Local Storage:</strong> Tasbih does not collect any personal identifier information. All your dhikr goals, history counter logs, preferences, and progress statistics are stored locally on your device&apos;s physical memory.
              </p>
              <p>
                <strong>No Cloud Uploads:</strong> We do not operate databases or backend API cloud engines that store your worship history or usage telemetry logs.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">3. Information Usage</h2>
              <p>
                Since we do not collect any personal data, we do not use, share, or sell your information to any third parties, advertisers, or analysis trackers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">4. Device Permissions</h2>
              <p>
                Our app may request basic permissions to optimize user experiences:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>Vibration (Haptics):</strong> To simulate subha bead counter feedback.</li>
                <li><strong>Notifications:</strong> To deliver scheduled daily Dhikr reminders.</li>
              </ul>
              <p>
                You can configure or decline these permission cycles at any time through your system settings panel.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">5. Children&apos;s Privacy</h2>
              <p>
                Our application does not gather information from any individual and is safe for users of all age brackets, including children under 13.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">6. Changes to This Policy</h2>
              <p>
                We may revise this privacy statement occasionally to reflect improvements. We recommend reading this document periodically.
              </p>
            </section>

            <section className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Contact Us</h2>
              <p>
                If you have any questions or feedback regarding this policy statement, please contact us at:
              </p>
              <p className="font-semibold text-primary dark:text-accent">
                support@tasbihapp.com
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
