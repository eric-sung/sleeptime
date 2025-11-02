import Link from 'next/link'
import { ArrowLeft, Brain, Clock, Zap } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Understanding Sleep Cycles: Complete Guide to Better Sleep - Sleep Time Calculator',
  description: 'Learn about the 90-minute sleep cycles, sleep stages, and how to optimize your rest for maximum energy and health.',
  keywords: 'sleep cycles, 90 minute sleep cycle, REM sleep, deep sleep, light sleep, sleep stages',
}

export default function SleepCyclesExplained() {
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
              <Brain className="w-8 h-8 text-purple-400" />
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                Understanding Sleep Cycles: The Science of Better Rest
              </h1>
            </div>
            <p className="text-gray-400 text-sm">Published: November 2, 2025 • 7 min read</p>
          </header>

          <div className="prose prose-invert max-w-none space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-3">What Are Sleep Cycles?</h2>
              <p className="leading-relaxed">
                A sleep cycle is a progression through the different stages of sleep, lasting approximately 
                <strong className="text-purple-400"> 90 minutes</strong>. During a typical night, you'll experience 
                4-6 complete cycles. Understanding these cycles is crucial for optimizing your sleep quality and 
                waking up feeling refreshed.
              </p>
            </section>

            <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-5">
              <h3 className="text-xl font-semibold text-purple-300 mb-3">The 90-Minute Rule</h3>
              <p className="mb-3">Each sleep cycle lasts about 90 minutes and includes all sleep stages:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
                <div className="bg-slate-700/50 rounded p-3">
                  <div className="text-2xl font-bold text-blue-400">50%</div>
                  <div className="text-xs">Light Sleep</div>
                </div>
                <div className="bg-slate-700/50 rounded p-3">
                  <div className="text-2xl font-bold text-purple-400">20%</div>
                  <div className="text-xs">Deep Sleep</div>
                </div>
                <div className="bg-slate-700/50 rounded p-3">
                  <div className="text-2xl font-bold text-pink-400">25%</div>
                  <div className="text-xs">REM Sleep</div>
                </div>
                <div className="bg-slate-700/50 rounded p-3">
                  <div className="text-2xl font-bold text-gray-400">5%</div>
                  <div className="text-xs">Awake</div>
                </div>
              </div>
            </div>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">The Four Stages of Sleep</h2>
              
              <div className="space-y-4">
                <div className="bg-slate-700/50 rounded-lg p-5 border-l-4 border-blue-400">
                  <h3 className="text-xl font-semibold text-blue-400 mb-2">Stage 1: Light Sleep (N1)</h3>
                  <p className="mb-2"><strong className="text-white">Duration:</strong> 1-5 minutes</p>
                  <p className="text-sm leading-relaxed">
                    The transition between wakefulness and sleep. Your muscles relax, breathing slows, and you can be 
                    easily awakened. This stage accounts for about 5% of total sleep time.
                  </p>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-5 border-l-4 border-cyan-400">
                  <h3 className="text-xl font-semibold text-cyan-400 mb-2">Stage 2: Light Sleep (N2)</h3>
                  <p className="mb-2"><strong className="text-white">Duration:</strong> 10-25 minutes</p>
                  <p className="text-sm leading-relaxed">
                    Your heart rate slows, body temperature drops, and eye movements stop. This is the stage where you 
                    spend most of your sleep time (about 45-50%). Brain waves slow down with occasional bursts of activity.
                  </p>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-5 border-l-4 border-purple-400">
                  <h3 className="text-xl font-semibold text-purple-400 mb-2">Stage 3: Deep Sleep (N3)</h3>
                  <p className="mb-2"><strong className="text-white">Duration:</strong> 20-40 minutes</p>
                  <p className="text-sm leading-relaxed mb-2">
                    The most restorative stage. Your body repairs tissues, builds muscle, strengthens the immune system, 
                    and consolidates memories. It's very difficult to wake someone during deep sleep.
                  </p>
                  <div className="bg-purple-900/30 rounded p-3 text-xs">
                    <strong className="text-purple-300">Key Benefits:</strong> Physical recovery, immune function, 
                    growth hormone release, tissue repair
                  </div>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-5 border-l-4 border-pink-400">
                  <h3 className="text-xl font-semibold text-pink-400 mb-2">Stage 4: REM Sleep</h3>
                  <p className="mb-2"><strong className="text-white">Duration:</strong> 10-60 minutes</p>
                  <p className="text-sm leading-relaxed mb-2">
                    Rapid Eye Movement sleep is when most dreaming occurs. Your brain is highly active, processing 
                    emotions and consolidating memories. Your body is temporarily paralyzed to prevent acting out dreams.
                  </p>
                  <div className="bg-pink-900/30 rounded p-3 text-xs">
                    <strong className="text-pink-300">Key Benefits:</strong> Memory consolidation, learning, 
                    emotional processing, creativity
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">How Cycles Progress Throughout the Night</h2>
              <p className="leading-relaxed mb-4">
                Sleep cycles aren't identical throughout the night. The composition of each cycle changes as the night progresses:
              </p>
              <div className="bg-slate-700/50 rounded-lg p-5">
                <ul className="space-y-3">
                  <li>
                    <strong className="text-purple-400">First Half of Night:</strong> More deep sleep (N3). Your body 
                    focuses on physical restoration and repair.
                  </li>
                  <li>
                    <strong className="text-pink-400">Second Half of Night:</strong> More REM sleep. Your brain processes 
                    emotions and consolidates memories.
                  </li>
                  <li>
                    <strong className="text-blue-400">Early Morning:</strong> Lighter sleep with longer REM periods. 
                    This is when you have the most vivid dreams.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Why Waking Between Cycles Matters</h2>
              <p className="leading-relaxed mb-4">
                Waking up at the end of a sleep cycle (rather than in the middle) can make you feel more refreshed and alert. 
                This is why sometimes you feel great after 6 hours of sleep but terrible after 7 hours.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-4">
                  <h4 className="font-semibold text-green-400 mb-2">✅ Waking Between Cycles</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Feel refreshed and alert</li>
                    <li>• Easy to get out of bed</li>
                    <li>• Better mood and energy</li>
                    <li>• Improved cognitive function</li>
                  </ul>
                </div>
                <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-400 mb-2">❌ Waking Mid-Cycle</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Groggy and disoriented</li>
                    <li>• Difficult to wake up</li>
                    <li>• Low energy throughout day</li>
                    <li>• Reduced mental clarity</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Optimal Sleep Durations Based on Cycles</h2>
              <div className="bg-slate-700/50 rounded-lg p-5">
                <p className="mb-3 text-sm">Based on 90-minute cycles, these are ideal sleep durations:</p>
                <ul className="space-y-2">
                  <li>• <strong className="text-white">4.5 hours</strong> (3 cycles) - Minimum for functioning ⚠️</li>
                  <li>• <strong className="text-white">6 hours</strong> (4 cycles) - Short but complete 😴</li>
                  <li>• <strong className="text-white">7.5 hours</strong> (5 cycles) - Good for most adults ✅</li>
                  <li>• <strong className="text-white">9 hours</strong> (6 cycles) - Ideal for optimal recovery 🌟</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Tips to Optimize Your Sleep Cycles</h2>
              <ol className="space-y-3 list-decimal list-inside">
                <li><strong className="text-white">Calculate backwards from wake time</strong> - Use multiples of 90 minutes</li>
                <li><strong className="text-white">Maintain consistent sleep schedule</strong> - Go to bed and wake at the same time daily</li>
                <li><strong className="text-white">Allow 15 minutes to fall asleep</strong> - Factor this into your bedtime</li>
                <li><strong className="text-white">Avoid alcohol before bed</strong> - It disrupts REM sleep</li>
                <li><strong className="text-white">Keep bedroom dark and cool</strong> - Promotes deeper sleep cycles</li>
                <li><strong className="text-white">Limit screen time before bed</strong> - Blue light delays sleep onset</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Conclusion</h2>
              <p className="leading-relaxed">
                Understanding sleep cycles empowers you to make better decisions about your sleep schedule. By aligning 
                your wake time with the end of a 90-minute cycle, you can wake up feeling more refreshed and energized. 
                Use our Sleep Time Calculator to find the perfect bedtime and wake time based on these natural cycles.
              </p>
            </section>
          </div>

          <footer className="mt-8 pt-6 border-t border-slate-700">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              <Clock className="w-4 h-4" />
              Calculate Your Optimal Sleep Time
            </Link>
          </footer>
        </article>
      </div>
    </main>
  )
}
