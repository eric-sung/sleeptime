import Link from 'next/link'
import { ArrowLeft, AlertTriangle, Clock } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sleep Deprivation Effects: What Happens When You Don\'t Sleep Enough - Sleep Time Calculator',
  description: 'Discover the serious effects of sleep deprivation on your body, brain, and health. Learn the signs, consequences, and how to recover from lack of sleep.',
  keywords: 'sleep deprivation, lack of sleep, sleep loss effects, insomnia consequences, sleep debt, health effects',
}

export default function SleepDeprivationEffects() {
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
              <AlertTriangle className="w-8 h-8 text-red-400" />
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                Sleep Deprivation Effects: What Happens When You Don't Sleep Enough
              </h1>
            </div>
            <p className="text-gray-400 text-sm">Published: November 2, 2025 • 9 min read</p>
          </header>

          <div className="prose prose-invert max-w-none space-y-6 text-gray-300">
            <section>
              <p className="leading-relaxed text-lg">
                Sleep deprivation is more than just feeling tired—it's a serious health concern that affects every 
                system in your body. Understanding the consequences of insufficient sleep can motivate you to 
                prioritize rest and make better sleep decisions.
              </p>
            </section>

            <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-5">
              <h3 className="text-xl font-semibold text-red-300 mb-2">⚠️ Critical Facts</h3>
              <ul className="space-y-1 text-sm">
                <li>• 1 in 3 adults don't get enough sleep regularly</li>
                <li>• Sleeping less than 7 hours increases risk of chronic diseases</li>
                <li>• Sleep deprivation costs the US economy $411 billion annually</li>
                <li>• Drowsy driving causes 100,000+ crashes per year in the US</li>
              </ul>
            </div>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">What is Sleep Deprivation?</h2>
              <p className="leading-relaxed mb-4">
                Sleep deprivation occurs when you consistently get less sleep than your body needs. This can be:
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-400 mb-2">Acute</h4>
                  <p className="text-sm">Short-term sleep loss (1-2 nights). Temporary but immediately impactful.</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-orange-400 mb-2">Chronic</h4>
                  <p className="text-sm">Ongoing sleep deficiency (weeks to months). Serious long-term health risks.</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-400 mb-2">Cumulative</h4>
                  <p className="text-sm">Sleep debt that builds up over time. Can take weeks to recover.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Immediate Effects (After 24 Hours)</h2>
              <div className="bg-slate-700/50 rounded-lg p-5">
                <p className="mb-3">Missing just one night of sleep has significant immediate impacts:</p>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <span className="text-2xl">🧠</span>
                    <div>
                      <strong className="text-white">Cognitive Impairment</strong>
                      <p className="text-sm text-gray-400">Equivalent to having a blood alcohol level of 0.10% 
                      (legally drunk in most places). Reduced attention, slower reaction time, impaired judgment.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-2xl">😤</span>
                    <div>
                      <strong className="text-white">Mood Changes</strong>
                      <p className="text-sm text-gray-400">Increased irritability, anxiety, and emotional instability. 
                      Reduced ability to handle stress.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-2xl">👁️</span>
                    <div>
                      <strong className="text-white">Physical Symptoms</strong>
                      <p className="text-sm text-gray-400">Microsleeps (brief 1-30 second lapses), droopy eyelids, 
                      increased appetite, coordination problems.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Short-Term Effects (1-2 Weeks)</h2>
              <div className="space-y-4">
                <div className="bg-slate-700/50 rounded-lg p-5 border-l-4 border-red-400">
                  <h3 className="text-xl font-semibold text-red-400 mb-2">Brain Function</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• <strong className="text-white">Memory Problems:</strong> Difficulty forming new memories and recalling information</li>
                    <li>• <strong className="text-white">Reduced Focus:</strong> Inability to concentrate on tasks for extended periods</li>
                    <li>• <strong className="text-white">Poor Decision Making:</strong> Impaired judgment and risk assessment</li>
                    <li>• <strong className="text-white">Slower Processing:</strong> Takes longer to complete mental tasks</li>
                  </ul>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-5 border-l-4 border-orange-400">
                  <h3 className="text-xl font-semibold text-orange-400 mb-2">Physical Health</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• <strong className="text-white">Weakened Immunity:</strong> 3x more likely to catch a cold</li>
                    <li>• <strong className="text-white">Increased Inflammation:</strong> Higher levels of inflammatory markers</li>
                    <li>• <strong className="text-white">Hormonal Imbalance:</strong> Disrupted cortisol, growth hormone, and insulin</li>
                    <li>• <strong className="text-white">Weight Gain:</strong> Increased hunger hormones (ghrelin) and decreased satiety (leptin)</li>
                  </ul>
                </div>

                <div className="bg-slate-700/50 rounded-lg p-5 border-l-4 border-yellow-400">
                  <h3 className="text-xl font-semibold text-yellow-400 mb-2">Emotional Impact</h3>
                  <ul className="space-y-2 text-sm">
                    <li>• <strong className="text-white">Mood Swings:</strong> Rapid emotional changes and overreactions</li>
                    <li>• <strong className="text-white">Increased Anxiety:</strong> Heightened stress response and worry</li>
                    <li>• <strong className="text-white">Depression Symptoms:</strong> Low mood, lack of motivation</li>
                    <li>• <strong className="text-white">Social Withdrawal:</strong> Reduced desire for social interaction</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Long-Term Effects (Chronic Sleep Deprivation)</h2>
              <p className="leading-relaxed mb-4">
                Consistently sleeping less than 7 hours per night increases your risk of serious health conditions:
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-400 mb-2">❤️ Cardiovascular Disease</h4>
                  <p className="text-sm mb-2">48% increased risk of heart disease and stroke</p>
                  <p className="text-xs text-gray-400">Sleep deprivation raises blood pressure, increases inflammation, 
                  and disrupts heart rhythm regulation.</p>
                </div>

                <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-400 mb-2">🍬 Type 2 Diabetes</h4>
                  <p className="text-sm mb-2">37% increased risk of developing diabetes</p>
                  <p className="text-xs text-gray-400">Poor sleep affects insulin sensitivity and glucose metabolism, 
                  leading to higher blood sugar levels.</p>
                </div>

                <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-400 mb-2">⚖️ Obesity</h4>
                  <p className="text-sm mb-2">55% increased risk in adults, 89% in children</p>
                  <p className="text-xs text-gray-400">Disrupted hunger hormones lead to increased appetite and 
                  preference for high-calorie foods.</p>
                </div>

                <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-400 mb-2">🧠 Cognitive Decline</h4>
                  <p className="text-sm mb-2">Increased risk of Alzheimer's and dementia</p>
                  <p className="text-xs text-gray-400">Sleep clears brain toxins (beta-amyloid). Chronic deprivation 
                  allows buildup linked to dementia.</p>
                </div>

                <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-400 mb-2">😔 Mental Health Disorders</h4>
                  <p className="text-sm mb-2">10x higher risk of depression</p>
                  <p className="text-xs text-gray-400">Chronic sleep loss alters brain chemistry and emotional 
                  regulation, contributing to anxiety and depression.</p>
                </div>

                <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-400 mb-2">🦠 Weakened Immune System</h4>
                  <p className="text-sm mb-2">More frequent and severe infections</p>
                  <p className="text-xs text-gray-400">Sleep deprivation reduces production of protective cytokines 
                  and infection-fighting antibodies.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Sleep Deprivation by the Numbers</h2>
              <div className="bg-slate-700/50 rounded-lg p-5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-red-400">17 hrs</div>
                    <div className="text-xs text-gray-400 mt-1">Awake = 0.05% BAC</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-orange-400">24 hrs</div>
                    <div className="text-xs text-gray-400 mt-1">Awake = 0.10% BAC</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-yellow-400">6 hrs</div>
                    <div className="text-xs text-gray-400 mt-1">Sleep for 2 weeks = 24hr deprivation</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-purple-400">11 days</div>
                    <div className="text-xs text-gray-400 mt-1">Longest recorded without sleep</div>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-4 text-center">BAC = Blood Alcohol Content</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Who is Most at Risk?</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-400 mb-2">High-Risk Groups:</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Shift workers and night workers</li>
                    <li>• Healthcare professionals</li>
                    <li>• New parents</li>
                    <li>• Students (especially college)</li>
                    <li>• People with sleep disorders</li>
                    <li>• Truck drivers and pilots</li>
                    <li>• Military personnel</li>
                  </ul>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-400 mb-2">Contributing Factors:</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Work demands and long hours</li>
                    <li>• Social obligations</li>
                    <li>• Screen time before bed</li>
                    <li>• Caffeine and alcohol use</li>
                    <li>• Stress and anxiety</li>
                    <li>• Poor sleep environment</li>
                    <li>• Medical conditions</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Understanding Sleep Debt</h2>
              <div className="bg-slate-700/50 rounded-lg p-5">
                <p className="leading-relaxed mb-3">
                  Sleep debt is the cumulative effect of not getting enough sleep. If you need 8 hours but only get 6, 
                  you accumulate 2 hours of sleep debt each night.
                </p>
                <div className="bg-purple-900/30 rounded p-4">
                  <h4 className="font-semibold text-purple-300 mb-2">Example Sleep Debt Calculation:</h4>
                  <p className="text-sm mb-2">Week of 6-hour nights (need 8 hours):</p>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• Daily deficit: 2 hours</li>
                    <li>• Weekly debt: 14 hours</li>
                    <li>• Monthly debt: 60 hours (2.5 full days!)</li>
                  </ul>
                </div>
                <p className="text-sm text-gray-400 mt-3">
                  <strong className="text-white">Important:</strong> You can't fully "catch up" on sleep debt with 
                  weekend sleep-ins. It takes consistent adequate sleep over weeks to recover.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">How to Recover from Sleep Deprivation</h2>
              <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-5">
                <h4 className="font-semibold text-green-300 mb-3">Recovery Strategy:</h4>
                <ol className="space-y-3 list-decimal list-inside text-sm">
                  <li>
                    <strong className="text-white">Prioritize sleep immediately</strong> - Make it your #1 health goal
                  </li>
                  <li>
                    <strong className="text-white">Add 1-2 extra hours per night</strong> - Gradually pay back sleep debt
                  </li>
                  <li>
                    <strong className="text-white">Maintain consistent schedule</strong> - Same bedtime/wake time daily
                  </li>
                  <li>
                    <strong className="text-white">Improve sleep hygiene</strong> - Optimize environment and habits
                  </li>
                  <li>
                    <strong className="text-white">Limit caffeine and alcohol</strong> - Especially in afternoon/evening
                  </li>
                  <li>
                    <strong className="text-white">Take short naps if needed</strong> - 20-30 minutes, before 3 PM
                  </li>
                  <li>
                    <strong className="text-white">Be patient</strong> - Full recovery takes 4-6 weeks of consistent sleep
                  </li>
                </ol>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Warning Signs You're Sleep Deprived</h2>
              <div className="bg-yellow-900/30 border border-yellow-500/50 rounded-lg p-5">
                <p className="mb-3 text-sm">Seek help if you experience:</p>
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <strong className="text-yellow-300">Physical Signs:</strong>
                    <ul className="mt-1 space-y-1 ml-4">
                      <li>• Constant fatigue despite rest</li>
                      <li>• Frequent illness</li>
                      <li>• Unexplained weight changes</li>
                      <li>• Chronic headaches</li>
                    </ul>
                  </div>
                  <div>
                    <strong className="text-yellow-300">Mental Signs:</strong>
                    <ul className="mt-1 space-y-1 ml-4">
                      <li>• Memory problems</li>
                      <li>• Difficulty concentrating</li>
                      <li>• Mood disorders</li>
                      <li>• Increased accidents/errors</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">When to See a Doctor</h2>
              <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-5">
                <p className="mb-3">Consult a healthcare provider if:</p>
                <ul className="space-y-2 text-sm">
                  <li>• You consistently can't fall asleep or stay asleep</li>
                  <li>• Sleep problems persist for more than 3 months</li>
                  <li>• You experience excessive daytime sleepiness despite adequate sleep time</li>
                  <li>• Your partner notices you stop breathing during sleep (sleep apnea)</li>
                  <li>• Sleep deprivation is affecting your work, relationships, or safety</li>
                  <li>• You have symptoms of depression or anxiety</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">Conclusion</h2>
              <p className="leading-relaxed">
                Sleep deprivation is a serious health issue with far-reaching consequences. The good news is that most 
                effects are reversible with consistent, adequate sleep. Prioritizing 7-9 hours of quality sleep isn't 
                a luxury—it's a necessity for your physical health, mental well-being, and overall quality of life. 
                Use our Sleep Time Calculator to establish a healthy sleep schedule that works for your lifestyle and 
                helps you avoid the dangers of sleep deprivation.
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
