import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions - Tasbih",
  description: "Read the Terms & Conditions of the Tasbih mobile application.",
};

export default function TermsConditions() {
  const lastUpdated = "July 2026";

  return (
    <main className="min-h-screen pt-28 pb-20 bg-gray-50 dark:bg-bg-dark transition-colors duration-300 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.01] dark:opacity-[0.02] islamic-pattern" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel p-8 sm:p-12 rounded-[32px] space-y-8">
          <div className="space-y-2 border-b border-gray-100 dark:border-gray-800 pb-6">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              Terms & Conditions
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-sans">
              Last updated: {lastUpdated}
            </p>
          </div>

          <div className="space-y-6 text-sm text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">1. Acceptance of Terms</h2>
              <p>
                By downloading and using the Tasbih application, you agree to comply with and be bound by these Terms & Conditions. If you do not agree to these terms, please do not use the application.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">2. License & Usage</h2>
              <p>
                We grant you a personal, non-exclusive, non-transferable, and revocable license to use the application strictly for your own personal and spiritual usage, in accordance with these Terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">3. Intellectual Property</h2>
              <p>
                All code, UI designs, layout systems, graphics, logos, and features in the Tasbih application remain the intellectual property of the Tasbih developer team. You may not copy, reverse engineer, or redistribute the software without written authorization.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">4. No Warranties</h2>
              <p>
                The Tasbih application is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, either express or implied. We do not guarantee that the app will operate error-free, uninterrupted, or without minor bugs.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">5. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, the developer of Tasbih shall not be liable for any direct, indirect, incidental, or consequential damages resulting from your use of or inability to use the application.
              </p>
            </section>

            <section className="space-y-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Contact Us</h2>
              <p>
                If you have any questions or feedback regarding these terms, please contact us at:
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
