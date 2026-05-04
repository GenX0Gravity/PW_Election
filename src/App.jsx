import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home as HomeIcon, Clock, BookOpen, HelpCircle,
  MessageSquare, BarChart2, Globe, Menu, X, Vote,
  Map, AlertCircle, Languages
} from 'lucide-react'
import Home from './components/Home'
import Journey from './components/Journey'
import Timeline from './components/Timeline'
import MythFact from './components/MythFact'
import Flashcards from './components/Flashcards'
import Quiz from './components/Quiz'
import Chat from './components/Chat'
import Analytics from './components/Analytics'
import Resources from './components/Resources'

const LANGUAGES = [
  { code: 'English', label: 'EN', full: 'English' },
  { code: 'Hindi', label: 'हिं', full: 'हिन्दी' },
  { code: 'Bengali', label: 'বাং', full: 'বাংলা' },
  { code: 'Tamil', label: 'தமி', full: 'தமிழ்' },
  { code: 'Telugu', label: 'తెలు', full: 'తెలుగు' },
  { code: 'Marathi', label: 'मरा', full: 'मराठी' },
  { code: 'Gujarati', label: 'ગુજ', full: 'ગુજરાતી' },
  { code: 'Kannada', label: 'ಕನ್', full: 'ಕನ್ನಡ' },
  { code: 'Malayalam', label: 'മലം', full: 'മലയാളം' },
  { code: 'Punjabi', label: 'ਪੰਜ', full: 'ਪੰਜਾਬੀ' },
]

const tabs = [
  { id: 'home',       label: 'Home',       icon: HomeIcon,       color: 'text-saffron-400' },
  { id: 'journey',    label: 'My Journey', icon: Map,            color: 'text-emerald-400' },
  { id: 'timeline',   label: 'Timeline',   icon: Clock,          color: 'text-blue-400' },
  { id: 'mythfact',   label: 'Myth vs Fact', icon: AlertCircle,  color: 'text-red-400' },
  { id: 'flashcards', label: 'Flashcards', icon: BookOpen,        color: 'text-purple-400' },
  { id: 'quiz',       label: 'Quiz',       icon: HelpCircle,     color: 'text-green-400' },
  { id: 'chat',       label: 'AI Guide',   icon: MessageSquare,  color: 'text-pink-400' },
  { id: 'analytics',  label: 'Analytics',  icon: BarChart2,      color: 'text-yellow-400' },
  { id: 'resources',  label: 'Resources',  icon: Globe,          color: 'text-cyan-400' },
]

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.25 } },
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [language, setLanguage] = useState('English')
  const [langOpen, setLangOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navigate = (id) => {
    setActiveTab(id)
    setMobileOpen(false)
    setLangOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPage = () => {
    switch (activeTab) {
      case 'home':       return <Home setActiveTab={navigate} language={language} />
      case 'journey':    return <Journey language={language} />
      case 'timeline':   return <Timeline />
      case 'mythfact':   return <MythFact />
      case 'flashcards': return <Flashcards />
      case 'quiz':       return <Quiz />
      case 'chat':       return <Chat language={language} setLanguage={setLanguage} />
      case 'analytics':  return <Analytics />
      case 'resources':  return <Resources />
      default:           return <Home setActiveTab={navigate} language={language} />
    }
  }

  const currentLang = LANGUAGES.find(l => l.code === language)

  return (
    <div className="min-h-screen bg-dark-900" style={{ background: 'linear-gradient(135deg, #080c18 0%, #0d1428 50%, #080c18 100%)' }}>

      {/* ── Navbar ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <motion.button onClick={() => navigate('home')} whileHover={{ scale: 1.03 }} className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-saffron-500 to-saffron-600 flex items-center justify-center shadow-glow-sm">
                <Vote size={20} className="text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="font-display font-bold text-white text-lg leading-tight">BharatVote Guide</div>
                <div className="text-xs text-slate-400 leading-tight">भारतवोट गाइड</div>
              </div>
            </motion.button>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center space-x-1">
              {tabs.map(tab => (
                <NavBtn key={tab.id} tab={tab} active={activeTab === tab.id} onClick={() => navigate(tab.id)} />
              ))}
            </nav>

            {/* Right controls */}
            <div className="flex items-center space-x-2">
              {/* Language Selector */}
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass border border-white/10 text-slate-300 hover:text-white text-xs font-medium transition-all"
                >
                  <Languages size={13} />
                  <span>{currentLang?.label}</span>
                </motion.button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-44 glass border border-white/15 rounded-2xl overflow-hidden shadow-2xl z-50"
                    >
                      {LANGUAGES.map(l => (
                        <button key={l.code} onClick={() => { setLanguage(l.code); setLangOpen(false) }}
                          className={`w-full text-left px-4 py-2.5 text-sm transition-all flex items-center gap-2 ${language === l.code ? 'bg-saffron-500/20 text-saffron-300' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                        >
                          <span className="text-xs opacity-60 w-8">{l.label}</span>
                          <span>{l.full}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Tricolor */}
              <div className="hidden lg:flex items-center space-x-1">
                <div className="w-2 h-6 rounded bg-saffron-500" />
                <div className="w-2 h-6 rounded bg-white/80" />
                <div className="w-2 h-6 rounded bg-indiaGreen-500" />
              </div>

              {/* Mobile menu */}
              <button onClick={() => setMobileOpen(!mobileOpen)} className="xl:hidden glass rounded-lg p-2 text-white">
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden glass border-t border-white/10"
            >
              <div className="px-4 py-3 grid grid-cols-3 gap-2">
                {tabs.map(tab => {
                  const Icon = tab.icon
                  return (
                    <button key={tab.id} onClick={() => navigate(tab.id)}
                      className={`flex items-center space-x-2 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${activeTab === tab.id ? 'nav-active text-saffron-400' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}>
                      <Icon size={14} className={activeTab === tab.id ? 'text-saffron-400' : 'text-slate-400'} />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Tricolor accent */}
      <div className="fixed top-16 left-0 right-0 h-0.5 z-40" style={{ background: 'linear-gradient(to right, #FF9933, transparent, #138808)' }} />

      {/* ── Main Content ── */}
      <main className="pt-20 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} variants={pageVariants} initial="initial" animate="animate" exit="exit">
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ── Footer ── */}
      <footer className="glass border-t border-white/10 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-saffron-500 to-saffron-600 flex items-center justify-center">
                <Vote size={14} className="text-white" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">BharatVote Guide</div>
                <div className="text-slate-500 text-xs">Empowering every Indian citizen to vote with confidence</div>
              </div>
            </div>
            <div className="flex items-center space-x-4 text-slate-500 text-xs">
              <span>🇮🇳 Jai Hind</span>
              <span>•</span>
              <span>© 2026 BharatVote Guide</span>
              <span>•</span>
              <a href="https://eci.gov.in" target="_blank" rel="noreferrer" className="hover:text-saffron-400 transition-colors">ECI Official</a>
              <span>•</span>
              <a href="https://voters.eci.gov.in" target="_blank" rel="noreferrer" className="hover:text-saffron-400 transition-colors">voters.eci.gov.in</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function NavBtn({ tab, active, onClick }) {
  const Icon = tab.icon
  return (
    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={onClick}
      className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${active ? 'nav-active text-saffron-400' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
      <Icon size={15} className={active ? 'text-saffron-400' : 'text-slate-400'} />
      <span>{tab.label}</span>
    </motion.button>
  )
}
