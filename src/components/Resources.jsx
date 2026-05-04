import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Book, Globe, Phone, FileText, Users, ChevronDown, ChevronUp } from 'lucide-react'

const RESOURCES = [
  {
    category:'Official Indian Election Sources', icon:Globe, color:'#FF9933',
    items:[
      { title:'Election Commission of India', url:'https://eci.gov.in', desc:'Official portal for all election information, voter registration, and results.' },
      { title:'Voter Helpline 1950', url:'https://nvsp.in', desc:'National toll-free helpline for voter services, EPIC queries, and election assistance.' },
      { title:'Voter Portal (NVSP)', url:'https://voters.eci.gov.in', desc:'Online portal to register as voter, check/update enrollment, and download EPIC.' },
      { title:'C-VIGIL App', url:'https://cvigil.eci.gov.in', desc:'Report election code violations in real-time. 100-minute mandatory response guarantee.' },
    ]
  },
  {
    category:'Voter Registration & Forms', icon:FileText, color:'#138808',
    items:[
      { title:'Form 6 — New Voter Registration', url:'https://voters.eci.gov.in', desc:'Register as a new voter aged 18+ in your constituency.' },
      { title:'Form 6A — Overseas Voters', url:'https://overseas.nvesp.in', desc:'For Indian citizens living abroad to register as overseas electors.' },
      { title:'Form 7 — Deletion of Entry', url:'https://voters.eci.gov.in', desc:'Object to inclusion of a name or get your name deleted from the voter list.' },
      { title:'Form 8 — Correction of Entries', url:'https://voters.eci.gov.in', desc:'Correct particulars in an existing entry in the Electoral Roll.' },
    ]
  },
  {
    category:'Constitutional & Legal Framework', icon:Book, color:'#2563eb',
    items:[
      { title:'Article 324 — ECI Establishment', url:'https://indiankanoon.org/doc/131075/', desc:'The constitutional provision establishing and empowering the Election Commission of India.' },
      { title:'Representation of the People Act 1951', url:'https://indiankanoon.org/doc/1501707/', desc:'The primary legislation governing the conduct of elections in India.' },
      { title:'10th Schedule — Anti-Defection', url:'https://indiankanoon.org/doc/1416121/', desc:'Constitutional provisions for disqualification of elected members on defection.' },
      { title:'61st Constitutional Amendment', url:'https://indiankanoon.org/doc/1478160/', desc:'Lowered the voting age from 21 to 18 years in 1988.' },
    ]
  },
  {
    category:'Educational Resources', icon:Users, color:'#8b5cf6',
    items:[
      { title:'SVEEP Portal', url:'https://sveep.eci.gov.in', desc:'Systematic Voters\' Education and Electoral Participation — awareness resources.' },
      { title:'Electoral Literacy Club', url:'https://eci.gov.in/elc/', desc:'ECI\'s initiative to promote electoral literacy among young citizens.' },
      { title:'Matdata Jagrukta', url:'https://eci.gov.in', desc:'Voter awareness campaigns, videos, and resource materials from ECI.' },
      { title:'National Voters Day (Jan 25)', url:'https://eci.gov.in', desc:'Celebrated every January 25 to promote voter enrollment and awareness.' },
    ]
  },
]

const GLOSSARY = [
  { term:'Affidavit (Form 26)', def:'Mandatory declaration by candidates disclosing assets, liabilities, criminal records, and education.' },
  { term:'By-Election', def:'Election to fill a mid-term vacancy due to death, resignation, or disqualification.' },
  { term:'Delimitation', def:'Redrawing constituency boundaries based on Census data. Done by the Delimitation Commission.' },
  { term:'Electoral Roll', def:'Official list of voters in a constituency. Must appear on it to vote.' },
  { term:'EPIC', def:'Electors Photo Identity Card — commonly called "Voter ID Card".' },
  { term:'Exit Poll', def:'Survey after voters exit polling stations. Banned from publication until last phase ends.' },
  { term:'FPTP', def:'First Past The Post — candidate with most votes wins, no majority needed.' },
  { term:'Hung Parliament', def:'When no single party wins a majority in Lok Sabha (272+ seats).' },
  { term:'Postal Ballot', def:'Voting by mail for armed forces, seniors 85+, PWD, and essential service workers.' },
  { term:'Returning Officer', def:'Government officer who conducts elections in a constituency and declares results.' },
  { term:'Silent Period', def:'48-hour ban on campaigning before polling closes.' },
  { term:'Voter Turnout', def:'Percentage of eligible voters who actually cast their votes in an election.' },
]

const KEY_ARTICLES = [
  { art:'Article 324', desc:'Superintendence, direction, and control of elections vested in ECI.' },
  { art:'Article 325', desc:'No person to be ineligible for inclusion in electoral rolls on grounds of religion, race, caste or sex.' },
  { art:'Article 326', desc:'Elections to Lok Sabha and State Assemblies to be on the basis of adult suffrage.' },
  { art:'Article 327', desc:'Parliament\'s power to make provision with respect to elections to Legislatures.' },
  { art:'Article 328', desc:'Power of State Legislature to make provision with respect to elections to that Legislature.' },
  { art:'10th Schedule', desc:'Anti-Defection Law — disqualification for voting against party line.' },
]

function ResourceSection({ section, index }) {
  const [open, setOpen] = useState(true)
  const Icon = section.icon
  return (
    <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:index*0.1 }}
      className="glass rounded-2xl border border-white/10 overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl" style={{ background:`${section.color}20` }}>
            <Icon size={18} style={{ color:section.color }} />
          </div>
          <h3 className="font-semibold text-white">{section.category}</h3>
        </div>
        {open ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
      </button>
      {open && (
        <div className="px-5 pb-5 grid md:grid-cols-2 gap-3">
          {section.items.map((item, i) => (
            <a key={i} href={item.url} target="_blank" rel="noopener noreferrer"
              className="flex items-start justify-between p-4 rounded-xl border border-white/8 hover:border-white/20 hover:bg-white/5 transition-all group">
              <div className="flex-1 mr-2">
                <h4 className="text-sm font-medium text-white group-hover:text-saffron-400 transition-colors mb-1">{item.title}</h4>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
              <ExternalLink size={13} className="text-slate-600 group-hover:text-saffron-400 flex-shrink-0 mt-0.5 transition-colors" />
            </a>
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default function Resources() {
  return (
    <div className="max-w-5xl mx-auto py-6 space-y-10">
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="text-center">
        <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 glass border border-cyan-500/30 text-cyan-400">📚 Reference Hub</div>
        <h1 className="font-display font-black text-4xl text-white mb-4">Resources & Reference</h1>
        <p className="text-slate-400 max-w-xl mx-auto">Official Indian election resources, constitutional articles, and a complete election glossary.</p>
      </motion.div>

      {/* Resource Sections */}
      <div className="space-y-4">
        {RESOURCES.map((section, i) => <ResourceSection key={i} section={section} index={i} />)}
      </div>

      {/* Constitutional Articles */}
      <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
        className="glass rounded-2xl p-6 border border-white/10">
        <h2 className="font-semibold text-white text-lg mb-5 flex items-center gap-2">
          <span className="text-saffron-400">🏛️</span> Key Constitutional Provisions
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {KEY_ARTICLES.map((a, i) => (
            <div key={i} className="flex gap-3 p-4 rounded-xl bg-white/5 border border-white/8">
              <div className="text-xs font-bold px-2 py-1 rounded-lg h-fit flex-shrink-0" style={{ background:'rgba(255,153,51,0.2)', color:'#FF9933' }}>{a.art}</div>
              <p className="text-slate-300 text-sm leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Glossary */}
      <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
        className="glass rounded-2xl p-6 border border-white/10">
        <h2 className="font-semibold text-white text-lg mb-5">📖 Election Glossary</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {GLOSSARY.map((g, i) => (
            <div key={i} className="flex gap-3 items-start p-3.5 rounded-xl bg-white/5 border border-white/8 hover:border-white/15 transition-all">
              <div className="text-xs font-bold text-saffron-400 mt-0.5 min-w-fit">{g.term}</div>
              <div className="w-px bg-white/10 self-stretch mx-1" />
              <p className="text-slate-400 text-xs leading-relaxed">{g.def}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Voter Helpline banner */}
      <motion.div initial={{ opacity:0, scale:0.97 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }}
        className="rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left"
        style={{ background:'linear-gradient(135deg, rgba(255,153,51,0.15), rgba(19,136,8,0.1))', border:'1px solid rgba(255,153,51,0.25)' }}>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl" style={{ background:'rgba(255,153,51,0.2)' }}>📞</div>
          <div>
            <p className="text-white font-bold text-lg">Voter Helpline</p>
            <p className="text-slate-400 text-sm">Free, 24×7 assistance for all voting queries</p>
          </div>
        </div>
        <div className="text-5xl font-black text-saffron-400 font-display">1950</div>
      </motion.div>
    </div>
  )
}
