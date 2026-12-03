import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy | GhostConverter",
  description:
    "How GhostConverter handles your privacy. Files are converted entirely in your browser and never uploaded to any server.",
};

export default function PrivacyPage() {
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
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-slate-400 mb-10">Last updated: August 2026</p>

        <div className="prose prose-slate max-w-none space-y-6 text-slate-600 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Your files never leave your device</h2>
            <p>
              GhostConverter converts files entirely inside your browser using client-side Web
              technology. Your images and files are <strong>never uploaded to any server</strong>,
              never transmitted, and never stored anywhere on our infrastructure. There is no upload
              mechanism in our code, so it is technically impossible for us to receive or access the
              content you convert.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">What we do not collect</h2>
            <p>
              Because conversions happen on your device, we do not collect, store, or process the
              files you convert. We do not have accounts, and we do not ask for your email or name to
              use the converter.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Advertising and cookies</h2>
            <p>
              GhostConverter is supported by Google AdSense, which may use cookies and/or web beacons
              to serve ads based on your prior visits to this and other websites. Google's use of the
              advertising cookie enables it and its partners to serve ads to you based on your visits.
              You can opt out of personalized advertising by visiting{" "}
              <a href="https://www.google.com/settings/ads" className="text-primary underline" target="_blank" rel="noopener noreferrer">
                Google Ads Settings
              </a>
              . We do not have access to or control over the cookies used by third-party advertisers.
            </p>
            <p>
              To serve and measure ads, Google AdSense may set cookies and process certain non-identifying
              information about your browser. Please see Google's Privacy &amp; Terms for details on how
              Google uses data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Third-party links</h2>
            <p>
              Our site may contain links to third-party websites. We are not responsible for the privacy
              practices or content of those sites. Advertisers or ad networks may collect information
              through banners or links.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Children's privacy</h2>
            <p>
              This service does not require any personal information and is safe for general use. We do
              not knowingly collect any personal data from children.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Changes to this policy</h2>
            <p>
              We may update this policy from time to time. Any changes will be posted on this page with
              an updated "Last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-900 mb-2">Contact</h2>
            <p>
              If you have questions about this policy, please contact us via the{" "}
              <Link href="/privacy" className="text-primary underline">feedback form</Link> or reach out through the Contact page.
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
