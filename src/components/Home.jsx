import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Users, Vote, BarChart2, MessageSquare, BookOpen, Clock, ShieldCheck, TrendingUp, Star, Map, AlertCircle, CheckSquare, ExternalLink, Zap } from 'lucide-react'

const stats = [
  { label: 'Eligible Voters', value: '968.8M', icon: Users, color: 'from-saffron-500 to-saffron-600' },
  { label: 'Lok Sabha Seats', value: '543', icon: Vote, color: 'from-indiaGreen-500 to-indiaGreen-600' },
  { label: 'Polling Stations', value: '1.05M', icon: ShieldCheck, color: 'from-blue-500 to-blue-600' },
  { label: '2024 Turnout', value: '66.33%', icon: TrendingUp, color: 'from-purple-500 to-purple-600' },
]

const features = [
  { id: 'journey', icon: Map, title: 'My Voter Journey', desc: 'Personalized step-by-step roadmap from eligibility → registration → verification → voting day.', color: 'from-emerald-500/20', border: 'border-emerald-500/30', glow: 'hover:border-emerald-400/50', iconColor: 'text-emerald-400', badge: '⭐ NEW' },
  { id: 'mythfact', icon: AlertCircle, title: 'Myth vs Fact', desc: 'Bust 10 common election myths with interactive 3D flip cards. Know the truth!', color: 'from-red-500/20', border: 'border-red-500/30', glow: 'hover:border-red-400/50', iconColor: 'text-red-400', badge: '⭐ NEW' },
  { id: 'chat', icon: MessageSquare, title: 'BharatVote AI', desc: 'Gemini-powered AI guide answers all your election questions in 10 Indian languages!', color: 'from-pink-500/20', border: 'border-pink-500/30', glow: 'hover:border-pink-400/50', iconColor: 'text-pink-400', badge: '🤖 AI' },
  { id: 'timeline', icon: Clock, title: 'Election Timeline', desc: 'Visual step-by-step journey through India\'s complete election process from delimitation to results.', color: 'from-blue-500/20', border: 'border-blue-500/30', glow: 'hover:border-blue-400/50', iconColor: 'text-blue-400', badge: null },
  { id: 'flashcards', icon: BookOpen, title: 'Flashcards', desc: '3D flip cards covering 20+ key terms: EVM, VVPAT, NOTA, MCC, SVEEP, and more.', color: 'from-purple-500/20', border: 'border-purple-500/30', glow: 'hover:border-purple-400/50', iconColor: 'text-purple-400', badge: null },
  { id: 'quiz', icon: Star, title: 'Smart Quiz', desc: '20 questions across Beginner, Advanced, Expert levels. Test your election knowledge!', color: 'from-green-500/20', border: 'border-green-500/30', glow: 'hover:border-green-400/50', iconColor: 'text-green-400', badge: null },
]

const quickActions = [
  { icon: '🔍', title: 'Check Voter List', desc: 'Is your name on the Electoral Roll?', link: 'https://voters.eci.gov.in', color: 'border-saffron-500/30 hover:border-saffron-400/60' },
  { icon: '📝', title: 'Register / Update', desc: 'Apply or update your voter registration', link: 'https://voters.eci.gov.in', color: 'border-indiaGreen-500/30 hover:border-indiaGreen-400/60' },
  { icon: '📱', title: 'C-VIGIL App', desc: 'Report election code violations', link: 'https://play.google.com/store/apps/details?id=in.nic.eci.cvigil', color: 'border-blue-500/30 hover:border-blue-400/60' },
  { icon: '📞', title: 'Voter Helpline', desc: 'Call 1950 for any election help', link: 'tel:1950', color: 'border-purple-500/30 hover:border-purple-400/60' },
]

const miniMyths = [
  { myth: 'Need Voter ID to vote', fact: '12 alternate IDs accepted' },
  { myth: 'NOTA cancels the election', fact: 'Highest vote-getter still wins' },
  { myth: 'NRIs cannot vote', fact: 'Can register via Form 6A' },
]

function AnimatedCounter({ target }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    const num = parseFloat(target.replace(/[^0-9.]/g, ''))
    const isDecimal = target.includes('.')
    let start = 0
    const step = num / 60
    const timer = setInterval(() => {
      start = Math.min(start + step, num)
      setCount(isDecimal ? start.toFixed(2) : Math.floor(start).toLocaleString())
      if (start >= num) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])
  return <span ref={ref}>{count}</span>
}

export default function Home({ setActiveTab }) {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i, size: Math.random() * 5 + 2,
    x: Math.random() * 100, y: Math.random() * 100,
    delay: Math.random() * 4, dur: 5 + Math.random() * 5,
  }))

  return (
    <div className="space-y-16 py-4">

      {/* ── HERO ── */}
      <div className="relative overflow-hidden rounded-3xl min-h-[580px] flex items-center"
        style={{ background: 'radial-gradient(ellipse at 30% 20%, rgba(255,153,51,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(19,136,8,0.12) 0%, transparent 60%), linear-gradient(135deg, #0d1628 0%, #060d1f 100%)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map(p => (
            <div key={p.id} className="absolute rounded-full opacity-30"
              style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%`, background: p.id % 3 === 0 ? '#FF9933' : p.id % 3 === 1 ? '#138808' : '#ffffff', animation: `floatAnim ${p.dur}s ease-in-out infinite ${p.delay}s` }} />
          ))}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #FF9933, transparent)', filter: 'blur(40px)' }} />
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #138808, transparent)', filter: 'blur(40px)' }} />
        </div>
        <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl" style={{ background: 'linear-gradient(to right, #FF9933 33.3%, #FFFFFF 33.3% 66.6%, #138808 66.6%)' }} />

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6 py-16">
          <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 150, delay: 0.1 }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-2xl mb-6 shadow-glow-lg animate-glow-pulse"
            style={{ background: 'linear-gradient(135deg, #FF9933, #FF7700)' }}>
            <Vote size={44} className="text-white" />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-saffron-500/30 text-saffron-300 text-xs font-semibold mb-5">
            <Zap size={11} />
            <span>Powered by Gemini AI • 10 Indian Languages</span>
          </motion.div>

          <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }}
            className="font-display text-5xl md:text-7xl font-black text-white mb-3 leading-tight">
            <span style={{ color: '#FF9933' }}>Bharat</span>
            <span className="text-white">Vote </span>
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(to right, #FF9933, #FFD700, #138808)' }}>Guide</span>
          </motion.h1>
          <motion.p initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-lg text-slate-400 mb-2">भारतवोट गाइड</motion.p>

          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35 }}
            className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Your intelligent civic companion. Understand how elections work, register to vote, bust myths, and cast your ballot with confidence.
          </motion.p>

          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4 justify-center">
            <HeroBtn label="Start My Journey" icon={Map} color="from-saffron-500 to-saffron-600" onClick={() => setActiveTab('journey')} />
            <HeroBtn label="Ask AI Guide" icon={MessageSquare} color="from-pink-600 to-pink-700" onClick={() => setActiveTab('chat')} />
            <HeroBtn label="Myth vs Fact" icon={AlertCircle} color="from-indiaGreen-500 to-indiaGreen-600" onClick={() => setActiveTab('mythfact')} />
          </motion.div>
        </div>
      </div>

      {/* ── STATS ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon
          return (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative glass rounded-2xl p-6 overflow-hidden group card-hover">
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${s.color} mb-4 shadow-glow-sm`}>
                <Icon size={22} className="text-white" />
              </div>
              <div className="font-display font-black text-3xl text-white"><AnimatedCounter target={s.value} /></div>
              <div className="text-slate-400 text-sm mt-1">{s.label}</div>
            </motion.div>
          )
        })}
      </div>

      {/* ── QUICK ACTIONS ── */}
      <div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-6">
          <h2 className="font-display font-bold text-2xl text-white mb-1">⚡ Quick Actions</h2>
          <p className="text-slate-400 text-sm">Direct links to the most common voter needs</p>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((a, i) => (
            <motion.a key={a.title} href={a.link} target="_blank" rel="noreferrer"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              whileHover={{ y: -3, scale: 1.02 }}
              className={`glass rounded-2xl p-4 border ${a.color} transition-all group`}>
              <div className="text-2xl mb-2">{a.icon}</div>
              <div className="font-semibold text-white text-sm group-hover:text-saffron-300 transition-colors">{a.title}</div>
              <div className="text-slate-500 text-xs mt-0.5">{a.desc}</div>
              <div className="flex items-center gap-1 mt-2 text-slate-600 group-hover:text-saffron-400 transition-colors text-xs">
                <ExternalLink size={10} /> Open
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* ── YOUTH BANNER ── */}
      <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
        className="rounded-2xl p-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(255,153,51,0.12) 0%, rgba(19,136,8,0.12) 100%)', border: '1px solid rgba(255,153,51,0.25)' }}>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="text-5xl">🎓</div>
          <div className="flex-1 text-center sm:text-left">
            <div className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-saffron-500/20 text-saffron-300 border border-saffron-500/30 mb-2">For Students & First-Time Voters (18–25)</div>
            <h3 className="font-bold text-white text-lg mb-1">Your Vote = Your Voice 🗣️</h3>
            <p className="text-slate-400 text-sm">India has 170+ million first-time eligible voters. The youth vote can shape the nation. Start your personalized voter journey — it takes less than 2 minutes!</p>
          </div>
          <button onClick={() => setActiveTab('journey')}
            className="flex-shrink-0 px-5 py-2.5 rounded-xl font-semibold text-white text-sm transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #FF9933, #FF7700)' }}>
            Start Journey →
          </button>
        </div>
      </motion.div>

      {/* ── MYTH PREVIEW ── */}
      <div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-white mb-1">🔍 Common Myths</h2>
            <p className="text-slate-400 text-sm">Don't be misled — know the truth</p>
          </div>
          <button onClick={() => setActiveTab('mythfact')} className="text-sm text-saffron-400 hover:text-saffron-300 flex items-center gap-1 transition-colors">
            See all 10 <ArrowRight size={14} />
          </button>
        </motion.div>
        <div className="grid sm:grid-cols-3 gap-4">
          {miniMyths.map((m, i) => (
            <motion.div key={m.myth} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => setActiveTab('mythfact')}
              whileHover={{ y: -3 }}
              className="glass rounded-2xl p-5 border border-white/10 hover:border-saffron-500/30 cursor-pointer transition-all group">
              <div className="text-xs text-red-400 font-medium mb-1">❌ MYTH</div>
              <div className="text-white text-sm font-medium mb-3 line-through opacity-60">{m.myth}</div>
              <div className="text-xs text-emerald-400 font-medium mb-1">✅ FACT</div>
              <div className="text-emerald-300 text-sm font-medium">{m.fact}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── FEATURE CARDS ── */}
      <div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-3">Everything You Need to Know</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Six powerful tools — all based on the official Indian Election Commission processes</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.button key={f.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.01 }}
                onClick={() => setActiveTab(f.id)}
                className={`text-left rounded-2xl p-6 bg-gradient-to-br border ${f.border} ${f.glow} transition-all duration-300 group`}
                style={{ background: 'linear-gradient(135deg, rgba(15,22,41,0.9), rgba(15,22,41,0.7))' }}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center glass group-hover:scale-110 transition-transform`}>
                    <Icon size={24} className={f.iconColor} />
                  </div>
                  {f.badge && <span className="text-xs px-2 py-0.5 rounded-full bg-saffron-500/20 text-saffron-300 border border-saffron-500/30 font-medium">{f.badge}</span>}
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                <div className="flex items-center mt-4 text-xs font-medium text-saffron-400">
                  <span>Explore</span>
                  <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* ── CTA ── */}
      <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
        className="relative rounded-3xl overflow-hidden p-8 md:p-12 text-center"
        style={{ background: 'linear-gradient(135deg, rgba(255,153,51,0.15) 0%, rgba(0,0,128,0.3) 50%, rgba(19,136,8,0.15) 100%)', border: '1px solid rgba(255,153,51,0.2)' }}>
        <div className="text-4xl mb-4">🇮🇳</div>
        <h2 className="font-display font-black text-2xl md:text-3xl text-white mb-4">
          "Every vote is a voice. Every voice shapes democracy."
        </h2>
        <p className="text-slate-400 mb-8">Empowering every Indian citizen to vote with confidence. जन-जन का अधिकार, लोकतंत्र हमारा।</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button onClick={() => setActiveTab('journey')}
            className="px-8 py-3.5 rounded-xl font-bold text-white transition-all hover:scale-105 hover:shadow-glow-md"
            style={{ background: 'linear-gradient(135deg, #FF9933, #FF7700)' }}>
            Start My Voter Journey →
          </button>
          <button onClick={() => setActiveTab('chat')}
            className="px-8 py-3.5 rounded-xl font-bold text-white glass border border-white/20 transition-all hover:scale-105">
            Ask BharatVote AI →
          </button>
        </div>
      </motion.div>
    </div>
  )
}

function HeroBtn({ label, icon: Icon, color, onClick }) {
  return (
    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={onClick}
      className={`flex items-center space-x-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r ${color} shadow-lg hover:shadow-glow-sm transition-all duration-200`}>
      <Icon size={18} />
      <span>{label}</span>
    </motion.button>
  )
}
