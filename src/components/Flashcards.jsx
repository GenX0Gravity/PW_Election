import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, RotateCcw, Tag } from 'lucide-react'

const API_CARDS = [
  { id: 1, category: 'institutions', term: 'ECI', definition: 'Election Commission of India — an autonomous constitutional authority under Article 324, responsible for administering all elections to Parliament, State Legislatures, and offices of President & Vice-President.' },
  { id: 2, category: 'technology', term: 'EVM', definition: 'Electronic Voting Machine — a tamper-proof standalone device used since 1999. Runs on a 6V alkaline battery, has zero network connectivity, and stores up to 3,840 votes per Ballot Unit.' },
  { id: 3, category: 'technology', term: 'VVPAT', definition: 'Voter Verifiable Paper Audit Trail — prints a paper slip showing the candidate name/symbol for 7 seconds after voting, allowing voters to physically verify their vote was cast correctly.' },
  { id: 4, category: 'processes', term: 'NOTA', definition: 'None Of The Above — introduced in 2013 by the Supreme Court. Allows voters to reject all candidates. Important: NOTA does NOT trigger a re-election even if it polls the most votes — the candidate with the highest regular votes still wins.' },
  { id: 5, category: 'processes', term: 'MCC', definition: 'Model Code of Conduct — ECI guidelines governing political parties and candidates during elections. Takes effect on election schedule announcement and ends on results day. Not a law, but enforced through Article 324 powers.' },
  { id: 6, category: 'processes', term: 'FPTP', definition: 'First Past The Post — India\'s electoral system where the candidate with the highest votes (not necessarily a majority) in a constituency wins. Critics say it leads to "wasted votes" but it ensures stable governments.' },
  { id: 7, category: 'institutions', term: 'Lok Sabha', definition: 'The Lower House of Indian Parliament with 543 directly elected seats. Members serve for 5 years. Majority threshold is 272 seats. Rajya Sabha cannot block Money Bills passed by Lok Sabha.' },
  { id: 8, category: 'institutions', term: 'Rajya Sabha', definition: 'The Upper House (Council of States) with 245 members. 233 elected by State Assemblies via Single Transferable Vote; 12 nominated by the President. It is a permanent house and cannot be dissolved.' },
  { id: 9, category: 'processes', term: 'SVEEP', definition: 'Systematic Voters\' Education and Electoral Participation — ECI\'s flagship national program to educate citizens and boost voter participation through campaigns, social media, and school programs.' },
  { id: 10, category: 'glossary', term: 'Delimitation', definition: 'The act of redrawing boundaries of parliamentary and assembly constituencies based on Census data. Done by the Delimitation Commission under the Delimitation Act. Its orders have the force of law and cannot be judicially reviewed.' },
  { id: 11, category: 'glossary', term: 'Electoral Roll', definition: 'The official list of voters registered in each constituency. Also called the Voter List. Citizens must appear on this list to be eligible to vote. It is revised annually by the Electoral Registration Officer.' },
  { id: 12, category: 'glossary', term: 'Returning Officer', definition: 'A government officer responsible for conducting elections in a constituency — from receiving nominations and conducting scrutiny to declaring results. Usually a District Collector or similar officer.' },
  { id: 13, category: 'glossary', term: 'Constituency', definition: 'A geographical unit that elects one representative to the legislature. India has 543 Lok Sabha and ~4,120 State Assembly constituencies. Each constituency has an Electoral Roll with all registered voters.' },
  { id: 14, category: 'processes', term: 'Affidavit (Form 26)', definition: 'A mandatory declaration filed by every candidate disclosing assets, liabilities, criminal records, and educational qualifications. This is a transparency measure introduced by the Supreme Court in 2002.' },
  { id: 15, category: 'technology', term: 'C-VIGIL', definition: 'Citizens Vigilance App — launched by ECI allowing citizens to report MCC violations in real time (with photo/video). The election authority has a mandatory 100-minute response time for all reports.' },
  { id: 16, category: 'glossary', term: 'By-Election', definition: 'An election held to fill a vacancy that arises mid-term due to death, resignation, or disqualification of a sitting member. Also called a "bye-election." Must be held within 6 months of the vacancy.' },
  { id: 17, category: 'glossary', term: 'Exit Poll', definition: 'A survey conducted immediately after voters exit the polling station. Publishing exit poll results before polling ends in ALL phases is prohibited under Section 126A of the Representation of the People Act, 1951.' },
  { id: 18, category: 'institutions', term: 'Chief Election Commissioner', definition: 'The head of the ECI. Enjoys constitutional protection — can only be removed by Parliament through impeachment, same as a Supreme Court judge. Tenure: 6 years or till age 65, whichever is earlier.' },
  { id: 19, category: 'processes', term: 'Postal Ballot', definition: 'A facility allowing specific categories of voters to vote by mail: Armed forces, government officials abroad, senior citizens aged 85+, disabled persons (PwD), and essential service workers.' },
  { id: 20, category: 'glossary', term: 'Anti-Defection Law', definition: 'The 10th Schedule of the Constitution disqualifies elected members who voluntarily give up party membership or vote against party whip without sanction. Introduced by the 52nd Constitutional Amendment in 1985.' },
]

const CATEGORIES = [
  { id: 'all', label: 'All Cards', color: 'text-slate-300' },
  { id: 'institutions', label: 'Institutions', color: 'text-blue-400' },
  { id: 'technology', label: 'Technology', color: 'text-purple-400' },
  { id: 'processes', label: 'Processes', color: 'text-saffron-400' },
  { id: 'glossary', label: 'Glossary', color: 'text-green-400' },
]

const catColors = {
  institutions: { bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.3)', text: '#60a5fa' },
  technology: { bg: 'rgba(168,85,247,0.15)', border: 'rgba(168,85,247,0.3)', text: '#c084fc' },
  processes: { bg: 'rgba(255,153,51,0.15)', border: 'rgba(255,153,51,0.3)', text: '#ff9933' },
  glossary: { bg: 'rgba(34,197,94,0.15)', border: 'rgba(34,197,94,0.3)', text: '#4ade80' },
}

export default function Flashcards() {
  const [category, setCategory] = useState('all')
  const [cards, setCards] = useState(API_CARDS)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const filtered = category === 'all' ? API_CARDS : API_CARDS.filter(c => c.category === category)
    setCards(filtered)
    setIndex(0)
    setFlipped(false)
  }, [category])

  const go = (dir) => {
    setDirection(dir)
    setFlipped(false)
    setIndex(i => (i + dir + cards.length) % cards.length)
  }

  const current = cards[index]
  if (!current) return null
  const cc = catColors[current.category] || catColors.glossary

  return (
    <div className="max-w-4xl mx-auto py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
        <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 glass border border-purple-500/30 text-purple-400">🃏 Interactive</div>
        <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-4">Election Flashcards</h1>
        <p className="text-slate-400 max-w-xl mx-auto">Click a card to flip and reveal the definition. Master 20+ key Indian election terms.</p>
      </motion.div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {CATEGORIES.map(cat => (
          <motion.button key={cat.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            onClick={() => setCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${category === cat.id ? 'text-white shadow-glow-sm' : 'glass text-slate-400 hover:text-white'}`}
            style={category === cat.id ? { background: 'linear-gradient(135deg, #FF9933, #cc7700)', border: '1px solid rgba(255,153,51,0.5)' } : {}}>
            {cat.label}
          </motion.button>
        ))}
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between mb-6 px-2">
        <span className="text-slate-500 text-sm">{index + 1} / {cards.length} cards</span>
        <div className="flex-1 mx-4 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(to right, #FF9933, #138808)', width: `${((index + 1) / cards.length) * 100}%` }} layout />
        </div>
        <span className="text-slate-500 text-sm">{Math.round(((index + 1) / cards.length) * 100)}%</span>
      </div>

      {/* Card */}
      <div className="flip-container" style={{ height: 360 }}>
        <AnimatePresence mode="wait">
          <motion.div key={`${current.id}-${category}`} initial={{ opacity: 0, x: direction * 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -direction * 60 }} transition={{ duration: 0.3 }}
            className="flip-container w-full h-full cursor-pointer" onClick={() => setFlipped(!flipped)}>
            <div className={`flip-card ${flipped ? 'flipped' : ''}`} style={{ width: '100%', height: '100%' }}>

              {/* Front */}
              <div className="flip-front flex flex-col items-center justify-center p-8 text-center" style={{ background: 'linear-gradient(135deg, rgba(15,22,41,0.95), rgba(25,32,55,0.95))', border: `1px solid ${cc.border}` }}>
                <div className="absolute top-4 right-4 text-xs font-medium px-3 py-1 rounded-full" style={{ background: cc.bg, color: cc.text, border: `1px solid ${cc.border}` }}>
                  <Tag size={10} className="inline mr-1" />{current.category}
                </div>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-2xl font-black" style={{ background: cc.bg, color: cc.text, border: `1px solid ${cc.border}` }}>
                  {current.term.slice(0, 1)}
                </div>
                <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-4">{current.term}</h2>
                <p className="text-slate-400 text-sm">Click to reveal definition</p>
                <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-saffron-500" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                    <div className="w-1.5 h-1.5 rounded-full bg-indiaGreen-500" />
                  </div>
                </div>
              </div>

              {/* Back */}
              <div className="flip-back flex flex-col items-center justify-center p-8 text-center" style={{ background: `linear-gradient(135deg, ${cc.bg}, rgba(15,22,41,0.97))`, border: `1px solid ${cc.border}` }}>
                <div className="mb-4 text-xs font-semibold px-3 py-1 rounded-full" style={{ background: cc.bg, color: cc.text }}>Definition</div>
                <h3 className="font-bold text-xl mb-4" style={{ color: cc.text }}>{current.term}</h3>
                <p className="text-slate-200 text-base leading-relaxed max-w-lg">{current.definition}</p>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
          onClick={() => go(-1)} disabled={cards.length <= 1}
          className="w-12 h-12 rounded-xl glass flex items-center justify-center text-slate-300 hover:text-white hover:border-white/30 transition-all border border-white/10">
          <ChevronLeft size={20} />
        </motion.button>

        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
          onClick={() => setFlipped(!flipped)}
          className="px-6 py-2.5 rounded-xl font-medium text-sm text-white transition-all"
          style={{ background: 'linear-gradient(135deg, #FF9933, #cc7700)' }}>
          <RotateCcw size={14} className="inline mr-2" />Flip Card
        </motion.button>

        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
          onClick={() => go(1)} disabled={cards.length <= 1}
          className="w-12 h-12 rounded-xl glass flex items-center justify-center text-slate-300 hover:text-white hover:border-white/30 transition-all border border-white/10">
          <ChevronRight size={20} />
        </motion.button>
      </div>

      {/* Mini grid preview */}
      <div className="mt-12">
        <h3 className="text-slate-400 font-medium text-sm mb-4">All Cards in This Category</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {cards.map((card, i) => {
            const c = catColors[card.category] || catColors.glossary
            return (
              <motion.button key={card.id} whileHover={{ scale: 1.03 }}
                onClick={() => { setIndex(i); setFlipped(false) }}
                className={`rounded-xl p-3 text-left transition-all text-sm border ${i === index ? '' : 'border-white/8 hover:border-white/20'}`}
                style={i === index ? { background: c.bg, border: `1px solid ${c.border}` } : { background: 'rgba(255,255,255,0.03)' }}>
                <div className="font-semibold truncate" style={{ color: i === index ? c.text : '#94a3b8' }}>{card.term}</div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
