import Link from 'next/link'
import { ArrowLeft, Users, Clock } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'How Much Sleep Do I Need? Age-Based Sleep Requirements - Sleep Time Calculator',
  description: 'Discover how much sleep you need based on your age, lifestyle, and health. Complete guide to optimal sleep duration for all age groups.',
  keywords: 'how much sleep, sleep requirements, sleep needs by age, optimal sleep duration, sleep hours',
}

export default function HowMuchSleepDoINeed() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Calculator
        </Link>

        <article className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 border border-slate-700">
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-8 h-8 text-purple-400" />
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                How Much Sleep Do I Need? Complete Guide by Age
              </h1>
            </div>
            <p className="text-gray-400 text-sm">Published: November 2, 2025 • 8 min read</p>
          </header>

          <div className="prose prose-invert max-w-none space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Sleep Requirements by Age</h2>
              <p className="leading-relaxed mb-4">
                Sleep needs vary significantly throughout your life. The National Sleep Foundation provides these 
                evidence-based recommendations:
              </p>
              
              <div className="space-y-3">
                <div className="bg-slate-700/50 rounded-lg p-4 border-l-4 border-blue-400">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">Newborns (0-3 months)</h4>
                    <span className="text-2xl font-bold text-blue-400">14-17h</span>
                  </div>
                  <p className="text-sm text-gray-400">Range: 11-19 hours including naps</p>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4 border-l-4 border-cyan-400">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">Infants (4-11 months)</h4>
                    <span className="text-2xl font-bold text-cyan-400">12-15h</span>
                  </div>
                  <p className="text-sm text-gray-400">Range: 10-18 hours including naps</p>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4 border-l-4 border-green-400">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">Toddlers (1-2 years)</h4>
                    <span className="text-2xl font-bold text-green-400">11-14h</span>
                  </div>
                  <p className="text-sm text-gray-400">Range: 9-16 hours including naps</p>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4 border-l-4 border-yellow-400">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">Preschoolers (3-5 years)</h4>
                    <span className="text-2xl font-bold text-yellow-400">10-13h</span>
                  </div>
                  <p className="text-sm text-gray-400">Range: 8-14 hours including naps</p>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4 border-l-4 border-orange-400">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">School Age (6-13 years)</h4>
                    <span className="text-2xl font-bold text-orange-400">9-11h</span>
                  </div>
                  <p className="text-sm text-gray-400">Range: 7-12 hours</p>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4 border-l-4 border-purple-400">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">Teenagers (14-17 years)</h4>
                    <span className="text-2xl font-bold text-purple-400">8-10h</span>
                  </div>
                  <p className="text-sm text-gray-400">Range: 7-11 hours</p>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4 border-l-4 border-pink-400">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">Young Adults (18-25 years)</h4>
                    <span className="text-2xl font-bold text-pink-400">7-9h</span>
                  </div>
                  <p className="text-sm text-gray-400">Range: 6-11 hours</p>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4 border-l-4 border-purple-500">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">Adults (26-64 years)</h4>
                    <span className="text-2xl font-bold text-purple-500">7-9h</span>
                  </div>
                  <p className="text-sm text-gray-400">Range: 6-10 hours</p>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-4 border-l-4 border-indigo-400">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-semibold text-white">Older Adults (65+ years)</h4>
                    <span className="text-2xl font-bold text-indigo-400">7-8h</span>
                  </div>
                  <p className="text-sm text-gray-400">Range: 5-9 hours</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Factors That Affect Your Sleep Needs</h2>
              <p className="leading-relaxed mb-4">
                While age is the primary factor, several other elements influence how much sleep you need:
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-400 mb-2">🏃 Activity Level</h4>
                  <p className="text-sm">Athletes and physically active people need more sleep for recovery and muscle repair.</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-400 mb-2">🤒 Health Status</h4>
                  <p className="text-sm">Illness, chronic conditions, or recovery from surgery increase sleep requirements.</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-400 mb-2">🤰 Pregnancy</h4>
                  <p className="text-sm">Pregnant women need additional sleep, especially in the first and third trimesters.</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-400 mb-2">😰 Stress Levels</h4>
                  <p className="text-sm">High stress or mental work demands can increase your body's need for restorative sleep.</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-400 mb-2">💊 Medications</h4>
                  <p className="text-sm">Some medications affect sleep quality, potentially requiring more sleep time.</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-400 mb-2">🧬 Genetics</h4>
                  <p className="text-sm">Some people are genetically predisposed to need more or less sleep.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Signs You're Getting Enough Sleep</h2>
              <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-5">
                <ul className="space-y-2">
                  <li className="flex gap-2"><span className="text-green-400">✓</span> You wake up feeling refreshed without an alarm</li>
                  <li className="flex gap-2"><span className="text-green-400">✓</span> You feel alert and energetic throughout the day</li>
                  <li className="flex gap-2"><span className="text-green-400">✓</span> You don't need caffeine to function</li>
                  <li className="flex gap-2"><span className="text-green-400">✓</span> You can concentrate and focus easily</li>
                  <li className="flex gap-2"><span className="text-green-400">✓</span> Your mood is stable and positive</li>
                  <li className="flex gap-2"><span className="text-green-400">✓</span> You don't feel sleepy during the day</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Signs You're Not Getting Enough Sleep</h2>
              <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-5">
                <ul className="space-y-2">
                  <li className="flex gap-2"><span className="text-red-400">✗</span> You need an alarm clock to wake up</li>
                  <li className="flex gap-2"><span className="text-red-400">✗</span> You hit snooze multiple times</li>
                  <li className="flex gap-2"><span className="text-red-400">✗</span> You feel groggy and tired during the day</li>
                  <li className="flex gap-2"><span className="text-red-400">✗</span> You rely heavily on caffeine</li>
                  <li className="flex gap-2"><span className="text-red-400">✗</span> You have difficulty concentrating</li>
                  <li className="flex gap-2"><span className="text-red-400">✗</span> You're irritable or moody</li>
                  <li className="flex gap-2"><span className="text-red-400">✗</span> You fall asleep within 5 minutes of lying down</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Quality vs. Quantity</h2>
              <p className="leading-relaxed mb-4">
                It's not just about how many hours you sleep, but also the quality of that sleep. Poor sleep quality 
                can make you feel tired even after 8-9 hours in bed.
              </p>
              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-5">
                <h4 className="font-semibold text-purple-300 mb-3">Factors Affecting Sleep Quality:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• <strong className="text-white">Sleep environment:</strong> Dark, quiet, cool room (60-67°F)</li>
                  <li>• <strong className="text-white">Sleep interruptions:</strong> Fewer awakenings = better quality</li>
                  <li>• <strong className="text-white">Deep sleep percentage:</strong> Should be 15-25% of total sleep</li>
                  <li>• <strong className="text-white">REM sleep:</strong> Should be 20-25% of total sleep</li>
                  <li>• <strong className="text-white">Sleep consistency:</strong> Regular schedule improves quality</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">How to Determine Your Personal Sleep Needs</h2>
              <div className="bg-slate-700/50 rounded-lg p-5">
                <h4 className="font-semibold text-white mb-3">The 2-Week Sleep Experiment:</h4>
                <ol className="space-y-3 list-decimal list-inside text-sm">
                  <li>Choose a 2-week period when you can maintain a consistent schedule</li>
                  <li>Go to bed at the same time every night</li>
                  <li>Don't set an alarm - let your body wake naturally</li>
                  <li>Track when you wake up and how you feel</li>
                  <li>After 2 weeks, calculate your average sleep duration</li>
                  <li>This is your body's natural sleep requirement</li>
                </ol>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Can You Sleep Too Much?</h2>
              <p className="leading-relaxed mb-3">
                Yes, consistently sleeping more than 9-10 hours may indicate:
              </p>
              <ul className="space-y-2 ml-4">
                <li>• Poor sleep quality (waking frequently)</li>
                <li>• Underlying health conditions (depression, sleep disorders)</li>
                <li>• Sleep debt from previous nights</li>
                <li>• Medication side effects</li>
              </ul>
              <p className="text-sm text-gray-400 mt-3">
                If you consistently need more than 9 hours and still feel tired, consult a healthcare provider.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Conclusion</h2>
              <p className="leading-relaxed">
                Most adults need 7-9 hours of sleep, but your individual needs may vary based on age, lifestyle, and 
                health factors. Pay attention to how you feel during the day - that's the best indicator of whether 
                you're getting enough sleep. Use our Sleep Time Calculator to determine the optimal bedtime and wake 
                time for your specific needs.
              </p>
            </section>
          </div>

          <footer className="mt-8 pt-6 border-t border-slate-700">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <Clock className="w-4 h-4" />
              Calculate Your Optimal Sleep Schedule
            </Link>
          </footer>
        </article>
      </div>
    </main>
  )
}
