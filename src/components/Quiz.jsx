import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, RotateCcw, Trophy, Timer, ChevronRight, Star } from 'lucide-react'

const QUESTIONS = [
  { id:1, cat:'beginner', q:'What is the minimum age to vote in India?', opts:['16 years','18 years','21 years','25 years'], ans:1, exp:'The 61st Constitutional Amendment Act, 1988 lowered the voting age from 21 to 18 years.' },
  { id:2, cat:'beginner', q:'Which body conducts elections in India?', opts:['Supreme Court','Lok Sabha','Election Commission of India','UPSC'], ans:2, exp:'The Election Commission of India (ECI) is an autonomous constitutional body under Article 324.' },
  { id:3, cat:'beginner', q:'What does EVM stand for?', opts:['Electoral Voting Mechanism','Electronic Voting Machine','Emergency Vote Monitor','Equal Vote Method'], ans:1, exp:'EVM = Electronic Voting Machine, used in Indian elections since 1999.' },
  { id:4, cat:'beginner', q:'How many seats are in the Lok Sabha?', opts:['520','543','545','552'], ans:1, exp:'The Lok Sabha has 543 elected seats (Anglo-Indian nominated seats abolished in 2020).' },
  { id:5, cat:'beginner', q:'What does NOTA mean?', opts:['No One To Attend','None Of The Above','Not On The Agenda','New Order To All'], ans:1, exp:'NOTA = None Of The Above, introduced in 2013 following a Supreme Court directive.' },
  { id:6, cat:'beginner', q:'VVPAT stands for?', opts:['Valid Vote Paper & Track','Voter Verifiable Paper Audit Trail','Voting Verification Paper Audit Track','Verified Voter Print Audit Trail'], ans:1, exp:'VVPAT = Voter Verifiable Paper Audit Trail. It prints a slip for 7 seconds after you vote.' },
  { id:7, cat:'beginner', q:'Under which Article is the ECI established?', opts:['Article 300','Article 315','Article 324','Article 352'], ans:2, exp:'Article 324 of the Constitution establishes and empowers the Election Commission of India.' },
  { id:8, cat:'beginner', q:'Which voting system is used for Lok Sabha?', opts:['Proportional Representation','First Past The Post','Alternative Vote','Two-Round System'], ans:1, exp:'India uses First Past The Post (FPTP) — the candidate with the most votes wins.' },
  { id:9, cat:'advanced', q:'When was NOTA introduced in Indian elections?', opts:['2009','2011','2013','2015'], ans:2, exp:'NOTA was introduced in 2013 (People\'s Union for Civil Liberties vs Union of India).' },
  { id:10, cat:'advanced', q:'Security deposit for Lok Sabha general candidate?', opts:['₹10,000','₹25,000','₹50,000','₹1,00,000'], ans:1, exp:'₹25,000 (₹12,500 for SC/ST). Forfeited if less than 1/6th of valid votes obtained.' },
  { id:11, cat:'advanced', q:'What is the Model Code of Conduct?', opts:['A law passed by Parliament','ECI guidelines for parties/candidates','A court order','Party constitution rules'], ans:1, exp:'MCC is a set of ECI guidelines — not legally binding but enforced through Article 324 powers.' },
  { id:12, cat:'advanced', q:'Which constitutional amendment lowered voting age from 21 to 18?', opts:['42nd','52nd','61st','73rd'], ans:2, exp:'The 61st Constitutional Amendment Act of 1988 lowered the voting age. It took effect in 1989.' },
  { id:13, cat:'advanced', q:'What is SVEEP?', opts:['A new EVM model','A voter awareness program','A court verdict','A form for candidates'], ans:1, exp:'SVEEP = Systematic Voters\' Education and Electoral Participation — ECI\'s flagship awareness program.' },
  { id:14, cat:'advanced', q:'EVMs were first used experimentally in which election?', opts:['1977 General','1982 Kerala Assembly','1989 General','1999 General'], ans:1, exp:'EVMs were first experimentally used in 50 booths in the 1982 Kerala Legislative Assembly election.' },
  { id:15, cat:'advanced', q:'Maximum votes an EVM ballot unit can store?', opts:['1,000','2,000','3,840','5,000'], ans:2, exp:'Each EVM Ballot Unit can store a maximum of 3,840 votes.' },
  { id:16, cat:'expert', q:'Rajya Sabha members are elected by whom?', opts:['Direct public vote','Elected members of State Assemblies','Members of Lok Sabha','President of India'], ans:1, exp:'Rajya Sabha members are elected by the elected members of State Legislative Assemblies via STV.' },
  { id:17, cat:'expert', q:'Delimitation Commission is constituted under which Act?', opts:['Representation of People Act','Delimitation Act 2002','Constitution','Election Laws Act'], ans:1, exp:'The Delimitation Commission is set up under the Delimitation Act, 2002.' },
  { id:18, cat:'expert', q:'Who was India\'s first Chief Election Commissioner?', opts:['T.N. Seshan','Sukumar Sen','S.P. Sen Verma','M.S. Gill'], ans:1, exp:'Sukumar Sen was the first CEC (1950–1958) who conducted India\'s first two general elections.' },
  { id:19, cat:'expert', q:'What is the "silence period" before polling?', opts:['24 hours','36 hours','48 hours','72 hours'], ans:2, exp:'Campaigning must stop 48 hours before polling closes — this is the "silence period" or dry day.' },
  { id:20, cat:'expert', q:'The Anti-Defection Law is in which Schedule?', opts:['8th Schedule','9th Schedule','10th Schedule','11th Schedule'], ans:2, exp:'Anti-Defection Law is in the 10th Schedule, added by the 52nd Constitutional Amendment in 1985.' },
]

const CATS = [
  { id:'all', label:'All Levels', icon:'⚡' },
  { id:'beginner', label:'Beginner', icon:'🌱' },
  { id:'advanced', label:'Advanced', icon:'🔥' },
  { id:'expert', label:'Expert', icon:'🏆' },
]

function Confetti() {
  const pieces = Array.from({ length: 50 }, (_, i) => ({
    id: i, x: Math.random() * 100, color: ['#FF9933','#138808','#ffffff','#FFD700','#9B59B6'][i % 5],
    delay: Math.random() * 2, dur: 1.5 + Math.random() * 2,
  }))
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map(p => (
        <motion.div key={p.id} initial={{ y: -20, x: `${p.x}vw`, opacity: 1 }}
          animate={{ y: '110vh', rotate: [0, 360, 720], opacity: [1, 1, 0] }}
          transition={{ duration: p.dur, delay: p.delay }}
          className="absolute w-3 h-3 rounded-sm" style={{ background: p.color }} />
      ))}
    </div>
  )
}

export default function Quiz() {
  const [cat, setCat] = useState('all')
  const [questions, setQuestions] = useState([])
  const [qi, setQi] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showExp, setShowExp] = useState(false)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const [time, setTime] = useState(30)
  const [showConfetti, setShowConfetti] = useState(false)
  const [answers, setAnswers] = useState([])
  const timerRef = useRef(null)

  useEffect(() => {
    const qs = cat === 'all' ? [...QUESTIONS] : QUESTIONS.filter(q => q.cat === cat)
    setQuestions(qs.sort(() => Math.random() - 0.5).slice(0, Math.min(10, qs.length)))
    setQi(0); setSelected(null); setShowExp(false); setScore(0); setDone(false); setTime(30); setAnswers([])
  }, [cat])

  useEffect(() => {
    if (done || showExp || selected !== null) return
    setTime(30)
    timerRef.current = setInterval(() => {
      setTime(t => {
        if (t <= 1) { clearInterval(timerRef.current); handleAnswer(-1); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [qi, done, showExp])

  const handleAnswer = (idx) => {
    clearInterval(timerRef.current)
    setSelected(idx)
    setShowExp(true)
    const q = questions[qi]
    const correct = idx === q?.ans
    if (correct) setScore(s => s + 1)
    setAnswers(a => [...a, { q: q?.q, correct, given: idx, rightIdx: q?.ans }])
  }

  const next = () => {
    if (qi < questions.length - 1) {
      setQi(qi + 1); setSelected(null); setShowExp(false)
    } else {
      setDone(true)
      if (score + (selected === questions[qi]?.ans ? 1 : 0) === questions.length) setShowConfetti(true)
    }
  }

  if (!questions.length) return <div className="text-center text-slate-400 py-20">Loading questions…</div>

  const q = questions[qi]
  const pct = Math.round((score / questions.length) * 100)

  if (done) {
    const finalScore = answers.filter(a => a.correct).length
    const finalPct = Math.round((finalScore / questions.length) * 100)
    return (
      <div className="max-w-3xl mx-auto py-6">
        {showConfetti && <Confetti />}
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass rounded-3xl p-8 text-center border border-white/10">
          <div className="text-6xl mb-4">{finalPct === 100 ? '🏆' : finalPct >= 70 ? '🌟' : finalPct >= 50 ? '📚' : '💪'}</div>
          <h2 className="font-display font-black text-3xl text-white mb-2">Quiz Complete!</h2>
          <div className="text-6xl font-black my-6" style={{ color: finalPct >= 70 ? '#138808' : finalPct >= 50 ? '#FF9933' : '#ef4444' }}>{finalPct}%</div>
          <p className="text-slate-300 text-lg mb-2">{finalScore} / {questions.length} correct</p>
          <p className="text-slate-400 mb-8">{finalPct >= 70 ? 'Excellent! You know Indian elections well!' : 'Keep learning — use the Flashcards and Timeline to brush up.'}</p>
          <button onClick={() => { setDone(false); setQi(0); setSelected(null); setShowExp(false); setScore(0); setAnswers([]); setTime(30) }}
            className="px-8 py-3 rounded-xl font-bold text-white transition-all hover:scale-105" style={{ background: 'linear-gradient(135deg, #FF9933, #cc7700)' }}>
            <RotateCcw size={16} className="inline mr-2" />Retry Quiz
          </button>
        </motion.div>

        <div className="mt-8 space-y-3">
          <h3 className="text-slate-400 font-semibold text-sm px-1">Question Review</h3>
          {answers.map((a, i) => (
            <div key={i} className={`rounded-xl p-4 border text-sm ${a.correct ? 'border-green-500/30 bg-green-500/10' : 'border-red-500/30 bg-red-500/10'}`}>
              <div className="flex items-start gap-2">
                {a.correct ? <CheckCircle size={16} className="text-green-400 flex-shrink-0 mt-0.5" /> : <XCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />}
                <div>
                  <p className="text-white font-medium mb-1">{a.q}</p>
                  <p className="text-slate-400">Correct: {questions[i]?.opts[a.rightIdx]}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
        <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 glass border border-green-500/30 text-green-400">🧠 Test Your Knowledge</div>
        <h1 className="font-display font-black text-4xl text-white mb-2">Election Quiz</h1>
        <p className="text-slate-400">Challenge yourself with 3 difficulty levels on Indian elections</p>
      </motion.div>

      {/* Category Selector */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {CATS.map(c => (
          <motion.button key={c.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            onClick={() => setCat(c.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${cat === c.id ? 'text-white' : 'glass text-slate-400 hover:text-white border border-white/10'}`}
            style={cat === c.id ? { background: 'linear-gradient(135deg, #FF9933, #cc7700)' } : {}}>
            {c.icon} {c.label}
          </motion.button>
        ))}
      </div>

      {/* Progress & Score */}
      <div className="glass rounded-2xl p-4 mb-6 border border-white/10">
        <div className="flex items-center justify-between mb-3 text-sm">
          <span className="text-slate-400">Question <span className="text-white font-bold">{qi + 1}</span> / {questions.length}</span>
          <span className="flex items-center gap-1.5 text-saffron-400 font-bold"><Star size={14} />Score: {score}</span>
          <span className={`flex items-center gap-1.5 font-mono font-bold ${time <= 10 ? 'text-red-400' : 'text-slate-300'}`}><Timer size={14} />{time}s</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(to right, #FF9933, #138808)', width: `${((qi) / questions.length) * 100}%` }} layout />
        </div>
        {/* Timer bar */}
        <div className="h-1 bg-white/5 rounded-full overflow-hidden mt-1.5">
          <motion.div className="h-full rounded-full transition-all" style={{ background: time <= 10 ? '#ef4444' : '#60a5fa', width: `${(time / 30) * 100}%` }} />
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div key={qi} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}
          className="glass rounded-2xl p-6 md:p-8 border border-white/10 mb-4">
          <div className="flex items-center gap-2 mb-5">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${q.cat === 'beginner' ? 'bg-green-500/20 text-green-400' : q.cat === 'advanced' ? 'bg-saffron-500/20 text-saffron-400' : 'bg-purple-500/20 text-purple-400'}`}>
              {q.cat.charAt(0).toUpperCase() + q.cat.slice(1)}
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-semibold text-white mb-6 leading-snug">{q.q}</h2>
          <div className="space-y-3">
            {q.opts.map((opt, i) => {
              let style = 'border-white/10 bg-white/5 text-slate-300 hover:border-saffron-500/50 hover:text-white'
              if (showExp) {
                if (i === q.ans) style = 'border-green-500 bg-green-500/20 text-green-300'
                else if (i === selected) style = 'border-red-500 bg-red-500/20 text-red-300'
                else style = 'border-white/5 bg-white/2 text-slate-500 opacity-50'
              }
              return (
                <motion.button key={i} whileHover={!showExp ? { x: 4 } : {}} onClick={() => !showExp && handleAnswer(i)}
                  disabled={showExp}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between ${style}`}>
                  <span className="font-medium">{opt}</span>
                  {showExp && i === q.ans && <CheckCircle size={18} className="text-green-400" />}
                  {showExp && i === selected && i !== q.ans && <XCircle size={18} className="text-red-400" />}
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Explanation */}
      <AnimatePresence>
        {showExp && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="rounded-xl p-4 mb-4 border border-blue-500/30 bg-blue-500/10">
            <p className="text-blue-300 text-sm"><span className="font-bold text-blue-200">💡 Explanation: </span>{q.exp}</p>
            <button onClick={next}
              className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #FF9933, #cc7700)' }}>
              {qi < questions.length - 1 ? 'Next Question' : 'See Results'} <ChevronRight size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
