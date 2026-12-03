import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Service | GhostConverter",
  description:
    "The terms governing your use of GhostConverter, a free client-side file conversion service.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans">
      <nav className="border-b border-slate-200 bg-white shadow-sm">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 font-extrabold text-2xl tracking-tighter">
            <span className="text-slate-900">
              Ghost<span className="text-primary font-black">Converter</span>
            </span>
          </Link>
          <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            ← Home
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-14">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-slate-400 mb-10">Last updated: August 2026</p>

        <div className="prose prose-slate max-w-none space-y-6 text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">1. Acceptance of terms</h2>
            <p>
              By accessing or using GhostConverter, you agree to be bound by these Terms of Service.
              If you do not agree with any part of these terms, please do not use the service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">2. Description of service</h2>
            <p>
              GhostConverter is a free, client-side file conversion tool. All conversion happens
              locally in your browser; we do not store, transmit, or process your files on our servers.
              The service is provided for lawful purposes only.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">3. Acceptable use</h2>
            <p>
              You agree not to use the service to convert or distribute any unlawful, infringing, or
              harmful content, or in any way that violates applicable law. You are solely responsible
              for the files you convert.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">4. No warranty</h2>
            <p>
              The service is provided "as is" and "as available" without warranties of any kind, express
              or implied. We make no guarantees regarding the accuracy, completeness, or suitability of
              conversion results for any purpose.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">5. Limitation of liability</h2>
            <p>
              To the maximum extent permitted by law, GhostConverter, its owners, and operators shall
              not be liable for any indirect, incidental, special, consequential, or punitive damages, or
              any loss of data or profits, arising from your use of or inability to use the service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">6. Advertising</h2>
            <p>
              The service displays advertisements served by third-party ad networks, including Google
              AdSense. We have no control over the content of such advertisements.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">7. Intellectual property</h2>
            <p>
              The name "GhostConverter" and the site's branding are owned by GhostConverter. You may not
              reproduce, duplicate, or exploit any part of the service without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">8. Changes to these terms</h2>
            <p>
              We may revise these terms at any time. Continued use of the service after changes
              constitutes acceptance of the revised terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">9. Contact</h2>
            <p>
              If you have questions about these terms, please reach out via the Contact page.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-400">
        <div className="max-w-3xl mx-auto px-6 flex justify-center gap-6">
          <Link href="/privacy" className="hover:text-slate-700 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-slate-700 transition-colors">Terms of Service</Link>
        </div>
      </footer>
    </div>
  );
}
