import React, { useState } from 'react'
import { motion } from 'framer-motion'

const MYTHS = [
  {
    category: 'Voting Rights',
    myth: '❌ MYTH: You MUST have a Voter ID (EPIC) to vote',
    fact: '✅ FACT: You can vote using any of 12 alternate government-issued photo IDs including Aadhaar, PAN card, Passport, Driving Licence, MNREGA card, and more!',
    mythColor: 'from-red-900/60 to-red-800/40',
    factColor: 'from-emerald-900/60 to-emerald-800/40',
    source: 'ECI Notification on Alternate Photo IDs',
  },
  {
    category: 'NOTA',
    myth: '❌ MYTH: If NOTA gets the most votes, the election is cancelled',
    fact: '✅ FACT: NOTA has NO legal impact on the result. Even if NOTA wins, the candidate with the highest valid votes still wins the seat. (Supreme Court, 2013)',
    mythColor: 'from-red-900/60 to-red-800/40',
    factColor: 'from-emerald-900/60 to-emerald-800/40',
    source: 'Supreme Court ruling — PUCL vs Union of India, 2013',
  },
  {
    category: 'Women Voters',
    myth: '❌ MYTH: Women need their husband\'s or family\'s permission to vote',
    fact: '✅ FACT: Voting is an individual constitutional right. Every citizen votes independently. No one can stop a woman (or any voter) from exercising their right.',
    mythColor: 'from-red-900/60 to-red-800/40',
    factColor: 'from-emerald-900/60 to-emerald-800/40',
    source: 'Article 326, Constitution of India',
  },
  {
    category: 'EVM Security',
    myth: '❌ MYTH: EVMs can be hacked remotely or tampered with',
    fact: '✅ FACT: EVMs are fully standalone with NO internet, Bluetooth, WiFi, or any wireless connectivity. They run on a 6V battery. Hacking is physically impossible.',
    mythColor: 'from-red-900/60 to-red-800/40',
    factColor: 'from-emerald-900/60 to-emerald-800/40',
    source: 'Technical Specifications, Election Commission of India',
  },
  {
    category: 'NRI Voters',
    myth: '❌ MYTH: Indians living abroad (NRIs) cannot vote in Indian elections',
    fact: '✅ FACT: NRIs with a valid Indian Passport can register as overseas voters via Form 6A at voters.eci.gov.in. They must be physically present in India on polling day to vote.',
    mythColor: 'from-red-900/60 to-red-800/40',
    factColor: 'from-emerald-900/60 to-emerald-800/40',
    source: 'Representation of the People (Amendment) Act, 2010',
  },
  {
    category: 'Student Voters',
    myth: '❌ MYTH: Students living in hostels or rented rooms cannot register to vote',
    fact: '✅ FACT: Students can register at their hostel/rental address as their ordinary place of residence, or continue to vote at their home constituency.',
    mythColor: 'from-red-900/60 to-red-800/40',
    factColor: 'from-emerald-900/60 to-emerald-800/40',
    source: 'ECI Guidelines on Student Voter Registration',
  },
  {
    category: 'Secret Ballot',
    myth: '❌ MYTH: The government can see how you voted on an EVM',
    fact: '✅ FACT: EVMs record votes in a completely randomised order with no connection to the voter sequence. Your vote is 100% secret — nobody, including ECI officials, can find out how you voted.',
    mythColor: 'from-red-900/60 to-red-800/40',
    factColor: 'from-emerald-900/60 to-emerald-800/40',
    source: 'EVM Technical Specifications, Ministry of Law',
  },
  {
    category: 'Voter List',
    myth: '❌ MYTH: Once you are on the voter list, you don\'t need to check again',
    fact: '✅ FACT: Voter lists are revised annually. Names can sometimes be erroneously deleted. Always verify your name at voters.eci.gov.in before every election!',
    mythColor: 'from-red-900/60 to-red-800/40',
    factColor: 'from-emerald-900/60 to-emerald-800/40',
    source: 'ECI Annual Electoral Roll Revision Process',
  },
  {
    category: 'Voter Registration',
    myth: '❌ MYTH: You can only register to vote once in your lifetime',
    fact: '✅ FACT: You can update your address (Form 8/8A), correct errors in your details (Form 8), transfer to a new constituency (Form 6), or register again if deleted.',
    mythColor: 'from-red-900/60 to-red-800/40',
    factColor: 'from-emerald-900/60 to-emerald-800/40',
    source: 'voters.eci.gov.in — Forms & Services',
  },
  {
    category: 'Election Results',
    myth: '❌ MYTH: A party must get more than 50% votes to win',
    fact: '✅ FACT: India uses First Past The Post (FPTP). A candidate only needs ONE MORE vote than the next candidate. There\'s no minimum percentage required to win.',
    mythColor: 'from-red-900/60 to-red-800/40',
    factColor: 'from-emerald-900/60 to-emerald-800/40',
    source: 'Representation of the People Act, 1951',
  },
]

function FlipCard({ myth, index }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className="h-64 cursor-pointer"
      style={{ perspective: '1000px' }}
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className="relative w-full h-full transition-transform duration-700"
        style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* Front — Myth */}
        <div
          className={`absolute inset-0 rounded-2xl p-5 flex flex-col justify-between bg-gradient-to-br ${myth.mythColor} border border-red-500/30`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div>
            <div className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-red-500/20 text-red-300 border border-red-500/30 mb-3">
              {myth.category}
            </div>
            <p className="text-white text-sm font-medium leading-relaxed">{myth.myth}</p>
          </div>
          <div className="flex items-center gap-1.5 text-red-300/60 text-xs">
            <span>👆 Tap to see the FACT</span>
          </div>
        </div>

        {/* Back — Fact */}
        <div
          className={`absolute inset-0 rounded-2xl p-5 flex flex-col justify-between bg-gradient-to-br ${myth.factColor} border border-emerald-500/30`}
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div>
            <div className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 mb-3">
              ✓ FACT
            </div>
            <p className="text-white text-sm font-medium leading-relaxed">{myth.fact}</p>
          </div>
          <div className="text-emerald-400/50 text-xs">📖 {myth.source}</div>
        </div>
      </div>
    </motion.div>
  )
}

export default function MythFact() {
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...new Set(MYTHS.map(m => m.category))]
  const filtered = filter === 'All' ? MYTHS : MYTHS.filter(m => m.category === filter)

  return (
    <div className="max-w-6xl mx-auto py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 glass border border-red-500/30 text-red-400">
          🔍 Myth Busting
        </div>
        <h1 className="font-display font-black text-4xl text-white mb-2">Myth vs Fact</h1>
        <p className="text-slate-400 max-w-xl mx-auto">
          Tap a card to flip it and reveal the truth. Clearing election misconceptions one myth at a time.
        </p>
      </motion.div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {categories.map(c => (
          <button key={c} onClick={() => setFilter(c)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filter === c ? 'text-white shadow-glow-sm' : 'glass border border-white/10 text-slate-400 hover:text-white'}`}
            style={filter === c ? { background: 'linear-gradient(135deg, #FF9933, #FF7700)' } : {}}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((myth, i) => (
          <FlipCard key={myth.myth} myth={myth} index={i} />
        ))}
      </div>

      {/* Info Banner */}
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="mt-10 rounded-2xl p-5 glass border border-saffron-500/20 flex items-start gap-3">
        <span className="text-2xl flex-shrink-0">💡</span>
        <div>
          <div className="text-white font-semibold text-sm mb-1">Spotted wrong information?</div>
          <p className="text-slate-400 text-sm">
            For official, verified election information always visit <a href="https://eci.gov.in" target="_blank" rel="noreferrer" className="text-saffron-400 hover:underline">eci.gov.in</a> or <a href="https://voters.eci.gov.in" target="_blank" rel="noreferrer" className="text-saffron-400 hover:underline">voters.eci.gov.in</a>, or call the Voter Helpline at <strong className="text-white">1950</strong>.
          </p>
        </div>
      </motion.div>
    </div>
  )
}
