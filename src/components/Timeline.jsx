import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Map, UserPlus, Calendar, FileText, CheckSquare, Megaphone, Vote, Trophy, ChevronRight, Info } from 'lucide-react'

const steps = [
  {
    id: 1, icon: Map, color: '#FF9933', label: 'Step 1',
    title: 'Delimitation of Constituencies',
    summary: 'Dividing the country into electoral constituencies.',
    details: [
      'India is divided into 543 Lok Sabha constituencies and ~4,120 State Assembly constituencies.',
      'The Delimitation Commission (constituted under the Delimitation Act, 2002) redraws boundaries based on Census data.',
      'Each constituency must elect one representative.',
      'Delimitation orders have the force of law and cannot be challenged in any court.',
      'Seats are reserved for SC and ST candidates based on population proportions.',
    ],
    badge: 'Constitutional Process',
  },
  {
    id: 2, icon: UserPlus, color: '#4ECDC4', label: 'Step 2',
    title: 'Voter Registration',
    summary: 'Preparation and revision of the Electoral Roll.',
    details: [
      'Citizens aged 18+ can register using Form 6 at voters.eci.gov.in or at Booth Level Officer\'s office.',
      'The Electoral Registration Officer (ERO) maintains the electoral roll for each constituency.',
      'The electoral roll is revised annually — summary revision and continuous updates.',
      'Documents required: Proof of age (birth certificate, school certificate) and Proof of residence.',
      'Voters receive an Electors Photo Identity Card (EPIC), commonly called a Voter ID.',
    ],
    badge: 'Civic Right',
  },
  {
    id: 3, icon: Calendar, color: '#9B59B6', label: 'Step 3',
    title: 'Announcement of Election Schedule',
    summary: 'ECI announces poll dates — MCC takes effect immediately.',
    details: [
      'The Election Commission of India announces the election schedule (poll dates, nomination dates, counting date).',
      'The Model Code of Conduct (MCC) comes into effect the moment the schedule is announced.',
      'Under MCC, the ruling government cannot announce new schemes or projects.',
      'Media cannot publish exit polls during the election period (until last phase ends).',
      'Typically announced 4–8 weeks before the first phase of polling.',
    ],
    badge: 'MCC Begins',
  },
  {
    id: 4, icon: FileText, color: '#E74C3C', label: 'Step 4',
    title: 'Filing of Nominations',
    summary: 'Candidates formally declare their intent to contest.',
    details: [
      'A candidate must file a nomination paper with the Returning Officer (RO) of the constituency.',
      'Form 2A (Nomination Paper) must be accompanied by Form 26 (Affidavit) disclosing assets, liabilities, criminal records.',
      'Security deposit: ₹25,000 for Lok Sabha (₹12,500 for SC/ST), ₹10,000 for State Assembly.',
      'Minimum age: 25 years for Lok Sabha, 25 years for State Assembly, 30 years for Rajya Sabha.',
      'A candidate can file up to 4 sets of nomination papers.',
    ],
    badge: 'Transparency',
  },
  {
    id: 5, icon: CheckSquare, color: '#F39C12', label: 'Step 5',
    title: 'Scrutiny & Withdrawal of Nominations',
    summary: 'RO validates nominations; candidates may withdraw.',
    details: [
      'The Returning Officer scrutinizes all nomination papers on the appointed day.',
      'Nominations can be rejected for: disqualification of candidate, invalid security deposit, or missing documents.',
      'After scrutiny, candidates have a window (usually 2 days) to withdraw their nominations.',
      'The final list of valid candidates is published, and ballot papers/EVM are prepared.',
      'The order of candidates on the EVM is determined by alphabetical order of names.',
    ],
    badge: 'Validation',
  },
  {
    id: 6, icon: Megaphone, color: '#27AE60', label: 'Step 6',
    title: 'Election Campaign',
    summary: '48-hour silence before polls; strict MCC enforcement.',
    details: [
      'Candidates and parties conduct rallies, door-to-door campaigns, and media campaigns.',
      'Campaign spending limits are strictly enforced: ₹95 lakh per Lok Sabha candidate, ₹40 lakh per Assembly candidate.',
      'The C-VIGIL app allows citizens to report MCC violations in real time — 100-minute mandatory response.',
      'No campaigning allowed within 200 metres of a polling station.',
      'Campaigning stops 48 hours before polling — this is called the "Silence Period."',
    ],
    badge: 'Democratic Contest',
  },
  {
    id: 7, icon: Vote, color: '#2980B9', label: 'Step 7',
    title: 'Polling Day',
    summary: 'Voters cast votes using tamper-proof EVMs.',
    details: [
      'Polling hours are typically 7:00 AM to 6:00 PM (varies by region and constituency type).',
      'Voters press a button on the EVM; the VVPAT prints a paper slip for 7 seconds for verification.',
      'Security forces are deployed to ensure free and fair voting.',
      'PwD (Persons with Disability), senior citizens aged 85+, and essential workers can vote by Postal Ballot.',
      'After voting ends, EVMs are sealed in the presence of candidates\' representatives and stored securely.',
    ],
    badge: 'Democracy in Action',
  },
  {
    id: 8, icon: Trophy, color: '#D35400', label: 'Step 8',
    title: 'Counting of Votes & Results',
    summary: 'FPTP winner declared by Returning Officer.',
    details: [
      'Counting begins on the announced date at a designated Counting Centre under strict security.',
      'EVM results are tallied round by round in the presence of candidates\' counting agents.',
      'The candidate with the highest number of votes wins (First Past The Post — no majority needed).',
      'The Returning Officer declares the winner and issues a Certificate of Election.',
      'The complete results are published on the ECI Results website in real time.',
    ],
    badge: 'Results',
  },
]

export default function Timeline() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="max-w-5xl mx-auto py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 glass border border-saffron-500/30 text-saffron-400">🇮🇳 Official Process</div>
        <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-4">Indian Election Timeline</h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">The complete step-by-step journey of how India conducts the world's largest democratic exercise.</p>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Central line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, #FF9933, #138808)', transform: 'translateX(-50%)' }} />

        <div className="space-y-8">
          {steps.map((step, i) => {
            const Icon = step.icon
            const isRight = i % 2 === 0
            return (
              <motion.div key={step.id} initial={{ opacity: 0, x: isRight ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 ${isRight ? '' : 'md:flex-row-reverse'}`}>

                {/* Icon dot */}
                <div className="absolute left-6 md:left-1/2 w-12 h-12 rounded-full border-4 border-dark-900 flex items-center justify-center z-10 shadow-lg" style={{ transform: 'translate(-50%, 0)', backgroundColor: step.color }}>
                  <Icon size={20} className="text-white" />
                </div>

                {/* Card */}
                <div className={`ml-16 md:ml-0 md:w-[46%] ${isRight ? 'md:pr-10' : 'md:pl-10'}`}>
                  <motion.button whileHover={{ scale: 1.01 }} onClick={() => setSelected(selected === step.id ? null : step.id)}
                    className="w-full text-left glass rounded-2xl p-5 border border-white/8 hover:border-white/20 transition-all duration-300 group">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ background: `${step.color}20`, color: step.color }}>{step.label}</span>
                          <span className="text-xs text-slate-500 px-2 py-0.5 rounded-full border border-white/10">{step.badge}</span>
                        </div>
                        <h3 className="font-semibold text-white text-lg mb-1">{step.title}</h3>
                        <p className="text-slate-400 text-sm">{step.summary}</p>
                      </div>
                      <motion.div animate={{ rotate: selected === step.id ? 90 : 0 }} className="flex-shrink-0 mt-1">
                        <ChevronRight size={18} className="text-slate-500 group-hover:text-white transition-colors" />
                      </motion.div>
                    </div>

                    <AnimatePresence>
                      {selected === step.id && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
                          className="overflow-hidden">
                          <div className="pt-4 mt-4 border-t border-white/10">
                            <div className="flex items-center gap-2 mb-3">
                              <Info size={14} style={{ color: step.color }} />
                              <span className="text-xs font-medium" style={{ color: step.color }}>Key Details</span>
                            </div>
                            <ul className="space-y-2">
                              {step.details.map((d, di) => (
                                <li key={di} className="flex items-start gap-2 text-sm text-slate-300">
                                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: step.color }} />
                                  {d}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>

                {/* Spacer for opposite side on desktop */}
                <div className="hidden md:block md:w-[46%]" />
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Summary bar */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="mt-16 rounded-2xl p-6 text-center" style={{ background: 'linear-gradient(135deg, rgba(255,153,51,0.1), rgba(19,136,8,0.1))', border: '1px solid rgba(255,153,51,0.2)' }}>
        <div className="text-3xl mb-3">🇮🇳</div>
        <p className="text-white font-semibold text-lg mb-2">World's Largest Democracy in Action</p>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">India conducts elections across 543 constituencies, often in multiple phases spanning 4–6 weeks, involving 1M+ polling stations and 1.5M+ security personnel.</p>
      </motion.div>
    </div>
  )
}
