import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, User, Zap, Languages, Eye, EyeOff } from 'lucide-react'

const LANGUAGES = [
  { code: 'English', label: 'English', flag: '🇬🇧' },
  { code: 'Hindi', label: 'हिन्दी', flag: '🇮🇳' },
  { code: 'Bengali', label: 'বাংলা', flag: '🟠' },
  { code: 'Tamil', label: 'தமிழ்', flag: '🟢' },
  { code: 'Telugu', label: 'తెలుగు', flag: '🔵' },
  { code: 'Marathi', label: 'मराठी', flag: '🟡' },
  { code: 'Gujarati', label: 'ગુજરાતી', flag: '🟣' },
  { code: 'Kannada', label: 'ಕನ್ನಡ', flag: '🔴' },
  { code: 'Malayalam', label: 'മലയാളം', flag: '🟤' },
  { code: 'Punjabi', label: 'ਪੰਜਾਬੀ', flag: '⚫' },
]

const SUGGESTIONS = [
  'Am I eligible to vote?', 'How to register as a first-time voter?', 'What is EPIC card?',
  'How does EVM work?', 'Can I vote without Voter ID?', 'What is NOTA?',
  'How to check my name on voter list?', 'What to carry on polling day?',
  'How many Lok Sabha seats?', 'What is VVPAT?', 'Explain MCC',
  'How do NRIs vote?', 'What is SVEEP?', 'What are voter rights?',
  'Tell me about ECI', 'Types of elections in India',
]

const LOCAL_KB = [
  { keys: ['evm', 'electronic voting', 'machine'], ans: '🖥️ **EVM (Electronic Voting Machine)** is a standalone, tamper-proof device with **no internet connection**. It runs on a 6V battery, stores up to 3,840 votes, and has been used since 1982 (pilot) and nationwide since 2004.' },
  { keys: ['vvpat', 'paper slip', 'paper audit'], ans: '🧾 **VVPAT** prints a paper slip showing the candidate\'s name and symbol for **7 seconds** after you vote, so you can verify your choice was recorded correctly.' },
  { keys: ['nota', 'none of the above'], ans: '❌ **NOTA** (None Of The Above) was introduced in 2013. Even if NOTA gets the most votes, the candidate with the **highest valid votes still wins**. The election is NOT cancelled.' },
  { keys: ['register', 'registration', 'form 6'], ans: '📝 Register at **voters.eci.gov.in** using Form 6, or use the **Voter Helpline App**. Need help? Call **1950**.' },
  { keys: ['epic', 'voter id', 'voter card'], ans: '🪪 **EPIC** = Electors\' Photo Identity Card. Apply at voters.eci.gov.in. Takes 4–6 weeks. You can vote with 12 alternate IDs even without it!' },
  { keys: ['eligible', 'eligibility', 'who can vote', 'age', 'am i'], ans: '✅ You can vote if: (1) Indian citizen, (2) Age **18+**, (3) Name on **Electoral Roll**, (4) Not legally disqualified. Register at voters.eci.gov.in.' },
  { keys: ['without voter id', 'alternate', 'no voter id', 'no epic', '12 id'], ans: '✅ You can vote **without EPIC** using these 12 IDs:\n• Aadhaar Card\n• Driving Licence\n• PAN Card\n• Indian Passport\n• Bank/Post Office passbook with photo\n• MNREGA Job Card\n• Health Insurance Smart Card\n• NPR Smart Card\n• Pension document with photo\n• Govt Service ID with photo\n• MP/MLA/MLC ID card\n• Unique Disability ID (UDID)' },
  { keys: ['lok sabha', 'parliament', '543'], ans: '🏛️ **Lok Sabha** has **543 directly elected seats**. Members serve up to 5 years. A party needs **272 seats** for a majority.' },
  { keys: ['rajya sabha', 'upper house'], ans: '🏛️ **Rajya Sabha** has **245 members** — 233 elected by State Assembly MLAs via Single Transferable Vote, 12 nominated by President. It\'s a permanent house.' },
  { keys: ['eci', 'election commission'], ans: '🏛️ **ECI** (Article 324) is an autonomous constitutional body that conducts all national and state elections. The Chief Election Commissioner has the same security as a Supreme Court judge.' },
  { keys: ['hi', 'hello', 'namaste', 'hey', 'start'], ans: '🙏 **Namaste! I\'m BharatVote Guide.**\n\nI can help you with:\n• 🗳️ Voter registration & EPIC card\n• 🏛️ Election types & processes\n• 🔍 EVM, VVPAT, NOTA explained\n• 📋 Your rights & responsibilities\n• 🌐 Available in 10 Indian languages!\n\nWhat would you like to know?' },
  { keys: ['check', 'voter list', 'name', 'electoral roll'], ans: '🔍 Check your name:\n1. Visit **voters.eci.gov.in** → Search Electoral Roll\n2. Use the **Voter Helpline App**\n3. Call **1950**\nUse your name + state + district, or your EPIC number.' },
  { keys: ['polling day', 'voting day', 'how to vote', 'booth'], ans: '🗳️ **Polling Day Steps:**\n1. Reach your booth (7AM–6PM)\n2. Show valid ID\n3. Sign/thumbprint in register\n4. Indelible ink on left index finger\n5. Press EVM button for your choice\n6. VVPAT slip confirms for 7 seconds\n7. Done! Your vote is secret.' },
  { keys: ['nri', 'abroad', 'overseas'], ans: '🌍 **NRIs** with a valid Indian passport can register via **Form 6A** at voters.eci.gov.in. They must be physically present in India on polling day to vote.' },
  { keys: ['mcc', 'model code', 'conduct'], ans: '📋 **MCC** activates when ECI announces the election schedule. It bans: use of government resources for campaigns, new schemes/projects, communal appeals, and voter bribery. Ends on results day.' },
  { keys: ['first time', 'new voter', 'first voter'], ans: '🌟 **First-Time Voter Checklist:**\n✅ Check eligibility (18+ by Jan 1 of election year)\n✅ Register at voters.eci.gov.in (Form 6)\n✅ Receive EPIC card (4–6 weeks)\n✅ Check your name on voter list before elections\n✅ Carry valid ID on polling day\n✅ Vote proudly! 🗳️' },
  { keys: ['rights', 'voter rights', 'responsibility'], ans: '⚖️ **Your Voter Rights:**\n• One person, one vote\n• Secret ballot — no one can see how you voted\n• NOTA option to reject all candidates\n• Assistance for disabled/elderly voters\n• Report violations via C-VIGIL app\n\n**Your Responsibilities:**\n• Register and keep details updated\n• Do NOT accept bribes to vote\n• Carry valid ID on polling day' },
  { keys: ['types', 'election types', 'kinds'], ans: '🏛️ **Types of Elections in India:**\n• **Lok Sabha** — National Parliament (543 seats)\n• **Rajya Sabha** — Upper House (245 members)\n• **Vidhan Sabha** — State Assembly\n• **Vidhan Parishad** — State Legislative Council (6 states)\n• **Municipal/Corporation** — City governance\n• **Panchayat** — Village governance\n• **Presidential** — Indirect via Electoral College' },
]

function findLocalResponse(input) {
  const lower = input.toLowerCase()
  for (const item of LOCAL_KB) {
    if (item.keys.some(k => lower.includes(k))) return item.ans
  }
  return "🤔 I didn't catch that. Try asking about: **voter registration, EPIC card, EVM, VVPAT, NOTA, election types, voter eligibility, polling day process, voter rights**, or **NRI voting**. Or call **1950** (Voter Helpline)!"
}

function renderText(text) {
  return text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="text-saffron-300 font-bold">{part}</strong> : part
  )
}

function MsgBubble({ msg }) {
  const isBot = msg.sender === 'bot'
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
      className={`flex ${isBot ? 'justify-start' : 'justify-end'} gap-3`}>
      {isBot && (
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
          style={{ background: 'linear-gradient(135deg, #FF9933, #cc7700)' }}>
          <Bot size={16} className="text-white" />
        </div>
      )}
      <div className={`max-w-[82%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${isBot ? 'glass border border-white/10 text-slate-200 rounded-tl-sm' : 'rounded-tr-sm text-white'}`}
        style={!isBot ? { background: 'linear-gradient(135deg, #FF9933, #cc7700)' } : {}}>
        {isBot ? renderText(msg.text) : msg.text}
        {msg.lang && msg.lang !== 'English' && (
          <div className="text-xs opacity-40 mt-1">• {msg.lang}</div>
        )}
      </div>
      {!isBot && (
        <div className="w-8 h-8 rounded-xl glass border border-white/10 flex items-center justify-center flex-shrink-0 mt-1">
          <User size={14} className="text-slate-400" />
        </div>
      )}
    </motion.div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex justify-start gap-3">
      <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FF9933, #cc7700)' }}>
        <Bot size={16} className="text-white" />
      </div>
      <div className="glass border border-white/10 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
        {[0, 1, 2].map(i => <div key={i} className="typing-dot w-2 h-2 rounded-full bg-slate-400" />)}
      </div>
    </div>
  )
}

export default function Chat({ language, setLanguage }) {
  const [messages, setMessages] = useState([{
    id: 1, sender: 'bot', lang: 'English',
    text: '🙏 Namaste! I\'m **BharatVote Guide** — your AI civic assistant.\n\nAsk me anything about Indian elections in any of 10 languages! 🌐\n\nTry: "How do I register to vote?" or "What is an EVM?"',
  }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [accessibilityMode, setAccessibilityMode] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, typing])

  const send = async (text) => {
    const q = text || input.trim()
    if (!q) return
    setInput('')
    const userMsg = { id: Date.now(), sender: 'user', text: q }
    setMessages(m => [...m, userMsg])
    setTyping(true)
    await new Promise(r => setTimeout(r, 500 + Math.random() * 500))
    setTyping(false)
    let resp, respLang = language
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q, language, accessibilityMode })
      })
      if (res.ok) {
        const data = await res.json()
        resp = data.response
        respLang = data.language
      }
    } catch { }
    if (!resp) resp = findLocalResponse(q)
    setMessages(m => [...m, { id: Date.now() + 1, sender: 'bot', text: resp, lang: respLang }])
  }

  const currentLang = LANGUAGES.find(l => l.code === language)

  return (
    <div className="max-w-4xl mx-auto py-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
        <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 glass border border-pink-500/30 text-pink-400">🤖 Gemini AI Powered</div>
        <h1 className="font-display font-black text-4xl text-white mb-2">BharatVote AI Guide</h1>
        <p className="text-slate-400">Ask anything about Indian elections — answers in <strong className="text-white">10 Indian languages</strong></p>
      </motion.div>

      <div className="glass rounded-3xl border border-white/10 overflow-hidden" style={{ height: 600 }}>
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-white/10 flex items-center gap-3 justify-between"
          style={{ background: 'linear-gradient(135deg, rgba(255,153,51,0.12), rgba(19,136,8,0.08))' }}>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FF9933, #cc7700)' }}>
                <Bot size={20} className="text-white" />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-dark-900" />
            </div>
            <div>
              <div className="text-white font-semibold text-sm">BharatVote AI Guide</div>
              <div className="text-xs text-green-400 flex items-center gap-1"><Zap size={10} />Online • 10 languages • Gemini AI</div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Accessibility */}
            <button onClick={() => setAccessibilityMode(!accessibilityMode)}
              title="Accessibility Mode — simple language"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${accessibilityMode ? 'bg-saffron-500/30 text-saffron-300 border border-saffron-500/40' : 'glass border border-white/10 text-slate-400 hover:text-white'}`}>
              {accessibilityMode ? <Eye size={12} /> : <EyeOff size={12} />}
              <span className="hidden sm:inline">Simple</span>
            </button>

            {/* Language Selector */}
            <div className="relative">
              <button onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass border border-white/10 text-slate-300 hover:text-white text-xs font-medium transition-all">
                <Languages size={12} />
                <span>{currentLang?.flag} {currentLang?.label}</span>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    className="absolute right-0 top-full mt-1 w-44 glass border border-white/15 rounded-2xl overflow-hidden shadow-2xl z-50">
                    {LANGUAGES.map(l => (
                      <button key={l.code} onClick={() => { setLanguage(l.code); setLangOpen(false) }}
                        className={`w-full text-left px-3 py-2 text-xs transition-all flex items-center gap-2 ${language === l.code ? 'bg-saffron-500/20 text-saffron-300' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}>
                        <span>{l.flag}</span><span>{l.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="overflow-y-auto p-5 space-y-4" style={{ height: 'calc(100% - 130px)' }}>
          {messages.map(msg => <MsgBubble key={msg.id} msg={msg} />)}
          {typing && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t border-white/10 p-3" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <form onSubmit={e => { e.preventDefault(); send() }} className="flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)}
              placeholder={language === 'English' ? 'Ask about Indian elections…' : `Ask in ${language}…`}
              className="flex-1 px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-saffron-500/50 transition-colors"
            />
            <motion.button type="submit" disabled={!input.trim()} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-4 py-3 rounded-xl text-white transition-all disabled:opacity-40"
              style={{ background: 'linear-gradient(135deg, #FF9933, #cc7700)' }}>
              <Send size={18} />
            </motion.button>
          </form>
        </div>
      </div>

      {/* Suggestions */}
      <div className="mt-5">
        <p className="text-slate-500 text-xs mb-3 flex items-center gap-1"><Zap size={10} />Quick questions — tap to ask</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map(s => (
            <motion.button key={s} whileHover={{ scale: 1.03 }} onClick={() => send(s)}
              className="glass border border-white/10 hover:border-saffron-500/40 text-slate-300 hover:text-white text-xs px-3 py-1.5 rounded-full transition-all">
              {s}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
