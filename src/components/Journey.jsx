import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, CheckCircle, Circle, ArrowRight, MapPin, User, CreditCard, RefreshCw } from 'lucide-react'

const STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal',
  '── Union Territories ──',
  'Andaman & Nicobar Islands','Chandigarh','Dadra & Nagar Haveli and Daman & Diu',
  'Delhi (NCT)','Jammu & Kashmir','Ladakh','Lakshadweep','Puducherry'
]

const JOURNEYS = {
  firstTime_noEpic: {
    title: 'First-Time Voter Journey 🌟',
    subtitle: 'Welcome to democracy! Here\'s your complete path to casting your first vote.',
    color: 'from-saffron-500 to-orange-600',
    steps: [
      { icon: '✅', title: 'Check Eligibility', desc: 'You must be an Indian citizen, 18+ years old (as of Jan 1 of the election year). You\'ll also need an address in the constituency you want to register in.', action: 'Confirm your age & citizenship', link: null, done: false },
      { icon: '📝', title: 'Register as a Voter', desc: 'Fill Form 6 online at voters.eci.gov.in or download the Voter Helpline App. Upload your photo, age proof, and address proof. Alternatively, visit your Booth Level Officer (BLO).', action: 'Register at voters.eci.gov.in', link: 'https://voters.eci.gov.in', done: false },
      { icon: '🪪', title: 'Get Your EPIC Card', desc: 'After your application is verified (usually 4–6 weeks), you\'ll receive your EPIC (Voter ID Card). You can track your application status online.', action: 'Track EPIC application', link: 'https://voters.eci.gov.in', done: false },
      { icon: '🔍', title: 'Verify Your Name on Voter List', desc: 'Check that your name appears correctly on the Electoral Roll. Do this at least 2 weeks before the election. Visit voters.eci.gov.in → "Search in Electoral Roll" or call 1950.', action: 'Search Electoral Roll', link: 'https://voters.eci.gov.in', done: false },
      { icon: '📋', title: 'Know Your Polling Booth', desc: 'Find your assigned polling booth address. Your voter slip (delivered before election) or the Voter Helpline App will show your booth location.', action: 'Find your booth', link: 'https://voters.eci.gov.in', done: false },
      { icon: '🗳️', title: 'Polling Day — Vote!', desc: 'Carry your EPIC (or any of 12 alternate IDs). Reach your booth by 7 AM. Show ID → Verification → Ink on finger → Press EVM → Done! Your vote is secret and counted.', action: 'What to carry checklist ↓', link: null, done: false },
    ]
  },
  firstTime_hasEpic: {
    title: 'Ready First-Timer Journey 🎉',
    subtitle: 'You have your Voter ID — almost ready! Just a few checks before election day.',
    color: 'from-indiaGreen-500 to-emerald-600',
    steps: [
      { icon: '🔍', title: 'Verify Your Name on Voter List', desc: 'Even with an EPIC, confirm your name is on the current Electoral Roll. Names can sometimes be missing. Visit voters.eci.gov.in → "Search in Electoral Roll" or call 1950.', action: 'Search Electoral Roll', link: 'https://voters.eci.gov.in', done: false },
      { icon: '📋', title: 'Find Your Polling Booth', desc: 'Your constituency and booth may have changed. Use the Voter Helpline App or voters.eci.gov.in to confirm your current polling booth address.', action: 'Find your booth', link: 'https://voters.eci.gov.in', done: false },
      { icon: '🗺️', title: 'Plan Your Visit', desc: 'Booths open at 7 AM and close at 6 PM (may vary). Go early to avoid long queues. Take a photo of your voter slip if delivered to your home.', action: 'Plan your polling day', link: null, done: false },
      { icon: '🗳️', title: 'Polling Day — Vote!', desc: 'Carry EPIC or alternate ID. Show ID → Sign register → Ink on finger → Press EVM → VVPAT confirms. You\'re done! Your vote is secret and fully counted.', action: 'See ID checklist ↓', link: null, done: false },
    ]
  },
  returning_hasEpic: {
    title: 'Returning Voter Preparation 🏛️',
    subtitle: 'Welcome back! Make sure everything is still up-to-date before you vote.',
    color: 'from-blue-500 to-indigo-600',
    steps: [
      { icon: '📍', title: 'Check Your Current Address', desc: 'If you\'ve moved since your last election, update your voter registration. Use Form 8A to transfer within the same constituency, or Form 6 for a new constituency.', action: 'Update address', link: 'https://voters.eci.gov.in', done: false },
      { icon: '🔍', title: 'Verify Your Name on Voter List', desc: 'Confirm your name is still on the Electoral Roll. Voter lists are revised annually — names can occasionally be deleted. Check at voters.eci.gov.in or call 1950.', action: 'Search Electoral Roll', link: 'https://voters.eci.gov.in', done: false },
      { icon: '📋', title: 'Confirm Your Polling Booth', desc: 'Your polling booth location may have changed. Verify using the Voter Helpline App or voters.eci.gov.in before election day.', action: 'Find your booth', link: 'https://voters.eci.gov.in', done: false },
      { icon: '🗳️', title: 'Vote on Election Day', desc: 'Carry your EPIC or alternate ID. Arrive early. Press the EVM button → VVPAT confirms. Every vote matters!', action: 'ID checklist ↓', link: null, done: false },
    ]
  },
  returning_noEpic: {
    title: 'Get/Replace Your Voter ID Journey 🪪',
    subtitle: 'No EPIC? No problem. Here\'s how to get or replace your Voter ID card.',
    color: 'from-purple-500 to-violet-600',
    steps: [
      { icon: '🔍', title: 'Check if You\'re Already Registered', desc: 'Before applying again, check if you\'re already on the voter list. Visit voters.eci.gov.in → "Search in Electoral Roll" using your name and address.', action: 'Search Electoral Roll', link: 'https://voters.eci.gov.in', done: false },
      { icon: '🪪', title: 'Apply for Duplicate EPIC / New EPIC', desc: 'If registered but lost your card: Visit your ERO (Electoral Registration Officer) office with an affidavit of loss + address proof. Or apply online at voters.eci.gov.in. If not registered: fill Form 6.', action: 'Apply online', link: 'https://voters.eci.gov.in', done: false },
      { icon: '📄', title: 'Gather Documents', desc: 'Age proof: Aadhaar, PAN, birth certificate, Class 10 certificate, or passport. Address proof: Aadhaar, utility bill (electricity/water), bank statement, or rental agreement.', action: 'Document checklist ready', link: null, done: false },
      { icon: '⏳', title: 'Wait for EPIC', desc: 'Processing takes 4–6 weeks. Track status at voters.eci.gov.in. If election is soon, remember you can vote with 12 alternate IDs even without EPIC!', action: 'Track application', link: 'https://voters.eci.gov.in', done: false },
      { icon: '🗳️', title: 'Vote (Even Without EPIC!)', desc: 'Don\'t wait for EPIC if election is soon. Aadhaar, PAN, Passport, Driving Licence, Bank Passbook with photo, MNREGA card — any of these 12 IDs lets you vote.', action: 'See alternate IDs ↓', link: null, done: false },
    ]
  }
}

const ALTERNATE_IDS = [
  '🪪 Aadhaar Card', '🚗 Driving Licence', '🛂 Indian Passport',
  '💳 PAN Card', '🏦 Bank/Post Office Passbook with photo',
  '🌾 MNREGA Job Card', '🏥 Health Insurance Smart Card (Ministry of Labour)',
  '📋 NPR Smart Card (RGI)', '👴 Pension document with photograph',
  '🏛️ Govt./PSU Service Identity Card with photo',
  '📜 MP/MLA/MLC Official Identity Card', '♿ Unique Disability ID (UDID)'
]

const WHAT_TO_CARRY = [
  '🪪 Voter ID (EPIC) or any 1 alternate ID',
  '📋 Voter slip (if received at home)',
  '📍 Know your polling booth address',
  '⏰ Go between 7 AM – 6 PM',
  '🚫 No phones inside polling booth',
  '🚫 No campaigning material near booth',
]

export default function Journey({ language }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({ firstTime: null, hasEpic: null, state: '' })
  const [journey, setJourney] = useState(null)
  const [expandedStep, setExpandedStep] = useState(null)
  const [completedSteps, setCompletedSteps] = useState(new Set())
  const [showAltIds, setShowAltIds] = useState(false)

  const handleAnswer = (key, value) => {
    const newAnswers = { ...answers, [key]: value }
    setAnswers(newAnswers)
    if (key === 'firstTime') setStep(1)
    if (key === 'hasEpic') setStep(2)
  }

  const handleState = (state) => {
    if (state === '── Union Territories ──') return
    const newAnswers = { ...answers, state }
    setAnswers(newAnswers)
    // Determine journey
    let key
    if (newAnswers.firstTime && !newAnswers.hasEpic) key = 'firstTime_noEpic'
    else if (newAnswers.firstTime && newAnswers.hasEpic) key = 'firstTime_hasEpic'
    else if (!newAnswers.firstTime && newAnswers.hasEpic) key = 'returning_hasEpic'
    else key = 'returning_noEpic'
    setJourney({ ...JOURNEYS[key], state })
    setStep(3)
  }

  const toggleStep = (i) => setExpandedStep(expandedStep === i ? null : i)
  const toggleDone = (i) => {
    const s = new Set(completedSteps)
    s.has(i) ? s.delete(i) : s.add(i)
    setCompletedSteps(s)
  }
  const reset = () => { setStep(0); setAnswers({ firstTime: null, hasEpic: null, state: '' }); setJourney(null); setExpandedStep(null); setCompletedSteps(new Set()); setShowAltIds(false) }

  return (
    <div className="max-w-3xl mx-auto py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 glass border border-emerald-500/30 text-emerald-400">🗺️ Smart Voter Journey</div>
        <h1 className="font-display font-black text-4xl text-white mb-2">Your Personal Voter Roadmap</h1>
        <p className="text-slate-400">Answer 3 quick questions — get a personalised step-by-step guide to vote</p>
      </motion.div>

      {/* Progress Bar */}
      {step < 3 && (
        <div className="flex items-center gap-2 mb-8">
          {['Are you a first-time voter?', 'Do you have a Voter ID?', 'Which state?'].map((label, i) => (
            <React.Fragment key={i}>
              <div className={`flex items-center gap-2 ${i <= step ? 'opacity-100' : 'opacity-30'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i < step ? 'bg-emerald-500 text-white' : i === step ? 'bg-saffron-500 text-white' : 'glass border border-white/20 text-slate-400'}`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className="text-xs text-slate-400 hidden sm:block">{label}</span>
              </div>
              {i < 2 && <div className={`flex-1 h-0.5 transition-all ${i < step ? 'bg-emerald-500' : 'bg-white/10'}`} />}
            </React.Fragment>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">

        {/* Q1: First time voter? */}
        {step === 0 && (
          <motion.div key="q1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <QuestionCard icon={<User size={28} className="text-saffron-400" />} question="Are you a first-time voter?" subtitle="Voting for the very first time in India?">
              <div className="grid grid-cols-2 gap-4">
                <AnswerBtn label="Yes, first time! 🌟" sublabel="I've never voted before" color="from-saffron-500 to-orange-500" onClick={() => handleAnswer('firstTime', true)} />
                <AnswerBtn label="No, returning voter" sublabel="I've voted before" color="from-blue-600 to-indigo-600" onClick={() => handleAnswer('firstTime', false)} />
              </div>
            </QuestionCard>
          </motion.div>
        )}

        {/* Q2: Have Voter ID? */}
        {step === 1 && (
          <motion.div key="q2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <QuestionCard icon={<CreditCard size={28} className="text-purple-400" />} question="Do you have a Voter ID (EPIC)?" subtitle="The Electors' Photo Identity Card issued by ECI">
              <div className="grid grid-cols-2 gap-4">
                <AnswerBtn label="Yes, I have it ✅" sublabel="I have my EPIC card" color="from-emerald-500 to-green-600" onClick={() => handleAnswer('hasEpic', true)} />
                <AnswerBtn label="No / Lost / Expired ❌" sublabel="I don't have an EPIC" color="from-red-600 to-rose-600" onClick={() => handleAnswer('hasEpic', false)} />
              </div>
            </QuestionCard>
          </motion.div>
        )}

        {/* Q3: State */}
        {step === 2 && (
          <motion.div key="q3" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            <QuestionCard icon={<MapPin size={28} className="text-pink-400" />} question="Which state are you from?" subtitle="Select your state or Union Territory">
              <select
                onChange={e => handleState(e.target.value)}
                defaultValue=""
                className="w-full px-4 py-3 rounded-xl glass border border-white/15 text-white text-sm focus:outline-none focus:border-saffron-500/60 transition-colors bg-transparent"
              >
                <option value="" disabled className="bg-slate-900">— Select your state / UT —</option>
                {STATES.map(s => (
                  <option key={s} value={s} disabled={s.startsWith('──')} className="bg-slate-900">
                    {s}
                  </option>
                ))}
              </select>
            </QuestionCard>
          </motion.div>
        )}

        {/* Journey Result */}
        {step === 3 && journey && (
          <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Header */}
            <div className={`rounded-3xl p-6 mb-6 bg-gradient-to-r ${journey.color} relative overflow-hidden`}>
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 0%, transparent 50%)' }} />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white/80 text-sm">📍 {journey.state}</span>
                  <button onClick={reset} className="flex items-center gap-1 text-white/70 hover:text-white text-xs transition-colors">
                    <RefreshCw size={12} /> Start over
                  </button>
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">{journey.title}</h2>
                <p className="text-white/80 text-sm">{journey.subtitle}</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="text-white/70 text-xs">{completedSteps.size}/{journey.steps.length} steps completed</div>
                  <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full transition-all" style={{ width: `${(completedSteps.size / journey.steps.length) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Steps */}
            <div className="space-y-3 mb-6">
              {journey.steps.map((s, i) => {
                const done = completedSteps.has(i)
                const expanded = expandedStep === i
                return (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                    className={`rounded-2xl border transition-all ${done ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-white/10 glass'}`}>
                    <div className="flex items-center gap-3 p-4 cursor-pointer" onClick={() => toggleStep(i)}>
                      <button onClick={e => { e.stopPropagation(); toggleDone(i) }}
                        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${done ? 'bg-emerald-500 text-white' : 'border-2 border-white/20 text-transparent'}`}>
                        {done ? <CheckCircle size={16} /> : <Circle size={16} className="text-white/20" />}
                      </button>
                      <span className="text-xl flex-shrink-0">{s.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className={`font-semibold text-sm ${done ? 'text-emerald-300 line-through opacity-60' : 'text-white'}`}>Step {i + 1}: {s.title}</div>
                      </div>
                      <ChevronRight size={16} className={`text-slate-500 transition-transform flex-shrink-0 ${expanded ? 'rotate-90' : ''}`} />
                    </div>
                    <AnimatePresence>
                      {expanded && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden">
                          <div className="px-4 pb-4 pl-16">
                            <p className="text-slate-300 text-sm leading-relaxed mb-3">{s.desc}</p>
                            {s.link ? (
                              <a href={s.link} target="_blank" rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white transition-all hover:scale-105"
                                style={{ background: 'linear-gradient(135deg, #FF9933, #FF7700)' }}>
                                {s.action} <ArrowRight size={12} />
                              </a>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-xs text-saffron-400 font-medium">{s.action}</span>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>

            {/* What to carry */}
            <div className="glass rounded-2xl border border-white/10 p-5 mb-4">
              <h3 className="font-semibold text-white mb-3 flex items-center gap-2">🗳️ What to Carry on Polling Day</h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {WHAT_TO_CARRY.map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-slate-300">{item}</div>
                ))}
              </div>
            </div>

            {/* Alternate IDs */}
            <div className="glass rounded-2xl border border-white/10 p-5">
              <button onClick={() => setShowAltIds(!showAltIds)} className="w-full flex items-center justify-between text-white font-semibold text-sm">
                <span>🪪 12 Accepted Alternate IDs (if no EPIC)</span>
                <ChevronRight size={16} className={`transition-transform ${showAltIds ? 'rotate-90' : ''}`} />
              </button>
              <AnimatePresence>
                {showAltIds && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="grid sm:grid-cols-2 gap-2 mt-4">
                      {ALTERNATE_IDS.map((id, i) => (
                        <div key={i} className="text-sm text-slate-300 flex items-center gap-1">{id}</div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function QuestionCard({ icon, question, subtitle, children }) {
  return (
    <div className="glass rounded-3xl border border-white/10 p-8">
      <div className="flex items-center gap-3 mb-2">
        {icon}
        <h2 className="font-display font-bold text-2xl text-white">{question}</h2>
      </div>
      <p className="text-slate-400 text-sm mb-6">{subtitle}</p>
      {children}
    </div>
  )
}

function AnswerBtn({ label, sublabel, color, onClick }) {
  return (
    <motion.button whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }} onClick={onClick}
      className={`p-5 rounded-2xl text-left bg-gradient-to-br ${color} shadow-lg hover:shadow-glow-sm transition-all`}>
      <div className="font-semibold text-white text-sm">{label}</div>
      <div className="text-white/70 text-xs mt-1">{sublabel}</div>
    </motion.button>
  )
}
