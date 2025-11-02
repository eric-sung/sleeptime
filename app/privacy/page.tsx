import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - Sleep Time Calculator',
  description: 'Privacy policy for Sleep Time Calculator. Learn how we protect your data and respect your privacy.',
  robots: 'index, follow',
}

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Calculator
        </Link>

        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-purple-600 p-3 rounded-full">
              <Shield className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            Privacy Policy
          </h1>
          <p className="text-gray-300 text-sm md:text-base">
            Last updated: November 2, 2025
          </p>
        </header>

        {/* Content */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 border border-slate-700 space-y-6 text-gray-300">
          
          {/* Introduction */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">Introduction</h2>
            <p className="leading-relaxed">
              Welcome to Sleep Time Calculator. We respect your privacy and are committed to protecting your personal data. 
              This privacy policy explains how we handle your information when you use our sleep calculation service.
            </p>
          </section>

          {/* Information We Collect */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">Information We Collect</h2>
            <p className="leading-relaxed mb-3">
              Our Sleep Time Calculator operates entirely in your browser. We collect and store the following information 
              <strong className="text-purple-400"> locally on your device only</strong>:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Your age group selection</li>
              <li>Your body type selection</li>
              <li>Your gender selection</li>
              <li>Your calculation history (last 5 calculations)</li>
              <li>Time inputs for sleep and wake calculations</li>
            </ul>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">How We Use Your Information</h2>
            <p className="leading-relaxed mb-3">
              The information stored locally on your device is used to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Calculate personalized sleep recommendations based on your profile</li>
              <li>Save your preferences for future visits</li>
              <li>Display your recent calculation history</li>
              <li>Provide a better user experience by remembering your settings</li>
            </ul>
          </section>

          {/* Data Storage */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">Data Storage and Security</h2>
            <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-4 mb-3">
              <p className="font-semibold text-purple-300 mb-2">🔒 Your Data Stays on Your Device</p>
              <p className="text-sm">
                All your data is stored using browser localStorage technology. This means your information 
                never leaves your device and is not transmitted to any server or third party.
              </p>
            </div>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong className="text-white">No server storage:</strong> We do not store any of your data on our servers</li>
              <li><strong className="text-white">No tracking:</strong> We do not track your usage or behavior</li>
              <li><strong className="text-white">No cookies:</strong> We do not use cookies for tracking purposes</li>
              <li><strong className="text-white">Complete control:</strong> You can clear your data anytime by clearing your browser's local storage</li>
            </ul>
          </section>

          {/* Third-Party Services */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">Third-Party Services</h2>
            <p className="leading-relaxed">
              Our website does not integrate with any third-party analytics, advertising, or tracking services. 
              Your privacy is fully protected.
            </p>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">Your Rights</h2>
            <p className="leading-relaxed mb-3">You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong className="text-white">Access:</strong> View all data stored locally in your browser</li>
              <li><strong className="text-white">Delete:</strong> Clear all stored data by clearing your browser's local storage</li>
              <li><strong className="text-white">Control:</strong> Choose what information to provide when using the calculator</li>
            </ul>
          </section>

          {/* How to Clear Your Data */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">How to Clear Your Data</h2>
            <p className="leading-relaxed mb-3">
              To remove all data stored by Sleep Time Calculator:
            </p>
            <div className="bg-slate-700/50 rounded-lg p-4 space-y-2">
              <p><strong className="text-white">Chrome/Edge:</strong> Settings → Privacy and security → Clear browsing data → Select "Cookies and other site data"</p>
              <p><strong className="text-white">Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data → Clear Data</p>
              <p><strong className="text-white">Safari:</strong> Preferences → Privacy → Manage Website Data → Remove All</p>
            </div>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">Children's Privacy</h2>
            <p className="leading-relaxed">
              Our service can be used by people of all ages. Since we do not collect any personal information 
              or transmit data to servers, there are no special privacy concerns for children using this calculator 
              under parental guidance.
            </p>
          </section>

          {/* Changes to Privacy Policy */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">Changes to This Privacy Policy</h2>
            <p className="leading-relaxed">
              We may update this privacy policy from time to time. Any changes will be posted on this page with 
              an updated revision date. We encourage you to review this policy periodically.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-3">Contact Us</h2>
            <p className="leading-relaxed">
              If you have any questions about this Privacy Policy or our practices, please feel free to contact us.
            </p>
          </section>

          {/* Disclaimer */}
          <section className="bg-slate-700/50 rounded-lg p-4 border border-slate-600">
            <h3 className="text-lg font-semibold text-white mb-2">Medical Disclaimer</h3>
            <p className="text-sm leading-relaxed">
              Sleep Time Calculator provides general sleep recommendations based on scientific guidelines. 
              This tool is for informational purposes only and should not be considered medical advice. 
              Always consult with a qualified healthcare professional for personalized medical guidance.
            </p>
          </section>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Calculator
          </Link>
        </div>
      </div>
    </main>
  )
}
