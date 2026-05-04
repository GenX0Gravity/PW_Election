import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { TrendingUp, Users, MapPin, Activity } from 'lucide-react'

const TURNOUT = [
  { year:'2004', turnout:58.07, registered:671.5 },
  { year:'2009', turnout:58.21, registered:716.98 },
  { year:'2014', turnout:66.40, registered:834.08 },
  { year:'2019', turnout:67.40, registered:900.0 },
  { year:'2024', turnout:66.33, registered:968.8 },
]

const STATE_TURNOUT = [
  { state:'Nagaland', turnout:83.6 }, { state:'Tripura', turnout:82.5 },
  { state:'Lakshadweep', turnout:81.1 }, { state:'Manipur', turnout:80.1 },
  { state:'Assam', turnout:79.4 }, { state:'West Bengal', turnout:78.9 },
  { state:'Sikkim', turnout:78.4 }, { state:'Chhattisgarh', turnout:76.3 },
  { state:'Goa', turnout:76.0 }, { state:'Mizoram', turnout:74.2 },
]

const DEMO = [
  { name:'18–25', value:15, color:'#FF9933' },
  { name:'26–40', value:35, color:'#138808' },
  { name:'41–60', value:30, color:'#2563eb' },
  { name:'60+', value:20, color:'#8b5cf6' },
]

const PARTY = [
  { party:'BJP', seats:240, color:'#FF6B35' },
  { party:'INC', seats:99, color:'#4ECDC4' },
  { party:'SP', seats:37, color:'#45B7D1' },
  { party:'AITC', seats:29, color:'#96CEB4' },
  { party:'DMK', seats:22, color:'#FFEAA7' },
  { party:'Others', seats:116, color:'#7f8c8d' },
]

const KPIs = [
  { label:'Eligible Voters', value:'968.8M', change:'+7.7%', icon:Users, color:'#FF9933' },
  { label:'2024 Turnout', value:'66.33%', change:'-1.07%', icon:TrendingUp, color:'#138808' },
  { label:'Polling Stations', value:'1.05M', change:'+2.1%', icon:MapPin, color:'#2563eb' },
  { label:'Registered Parties', value:'2,796', change:'active', icon:Activity, color:'#8b5cf6' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="glass border border-white/20 rounded-xl px-4 py-3 shadow-xl">
      <p className="text-saffron-400 font-semibold text-sm mb-2">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-slate-200 text-sm">{entry.name}: <span className="font-bold" style={{ color: entry.color }}>{entry.value}{entry.name === 'turnout' ? '%' : ''}</span></p>
      ))}
    </div>
  )
}

export default function Analytics() {
  return (
    <div className="max-w-6xl mx-auto py-6 space-y-10">
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="text-center">
        <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 glass border border-yellow-500/30 text-yellow-400">📊 Real Data</div>
        <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-4">Election Analytics</h1>
        <p className="text-slate-400 max-w-xl mx-auto">Visualizing the pulse of Indian democracy through data</p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPIs.map((k, i) => {
          const Icon = k.icon
          return (
            <motion.div key={k.label} initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.1 }}
              whileHover={{ y:-4 }}
              className="glass rounded-2xl p-5 border border-white/10 hover:border-white/20 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2.5 rounded-xl" style={{ background:`${k.color}20` }}>
                  <Icon size={18} style={{ color:k.color }} />
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${k.change.startsWith('+') ? 'text-green-400 bg-green-400/10' : k.change === 'active' ? 'text-blue-400 bg-blue-400/10' : 'text-red-400 bg-red-400/10'}`}>{k.change}</span>
              </div>
              <div className="font-display font-black text-2xl text-white">{k.value}</div>
              <div className="text-slate-500 text-xs mt-1">{k.label}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Area chart - turnout trend */}
        <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
          className="glass rounded-2xl p-6 border border-white/10">
          <h3 className="font-semibold text-white text-lg mb-1">Voter Turnout Trend</h3>
          <p className="text-slate-500 text-xs mb-5">General Elections 2004–2024</p>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={TURNOUT}>
              <defs>
                <linearGradient id="turnGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FF9933" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#FF9933" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill:'#64748b', fontSize:12 }} />
              <YAxis domain={[55,70]} axisLine={false} tickLine={false} tick={{ fill:'#64748b', fontSize:12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="turnout" stroke="#FF9933" strokeWidth={3} fill="url(#turnGrad)" dot={{ r:5, fill:'#FF9933', strokeWidth:2, stroke:'#0a0e1a' }} activeDot={{ r:7 }} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Donut - demographics */}
        <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
          className="glass rounded-2xl p-6 border border-white/10">
          <h3 className="font-semibold text-white text-lg mb-1">Voter Age Demographics</h3>
          <p className="text-slate-500 text-xs mb-5">Approximate distribution of electorate</p>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="60%" height={200}>
              <PieChart>
                <Pie data={DEMO} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                  {DEMO.map((d,i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background:'rgba(15,22,41,0.95)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 flex-1">
              {DEMO.map(d => (
                <div key={d.name} className="flex items-center gap-2 text-sm">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background:d.color }} />
                  <span className="text-slate-400 flex-1">{d.name}</span>
                  <span className="font-bold text-white">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Bar - state turnout */}
        <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
          className="glass rounded-2xl p-6 border border-white/10">
          <h3 className="font-semibold text-white text-lg mb-1">Top 10 States by Turnout</h3>
          <p className="text-slate-500 text-xs mb-5">General Election 2024</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={STATE_TURNOUT} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
              <XAxis type="number" domain={[65,90]} axisLine={false} tickLine={false} tick={{ fill:'#64748b', fontSize:11 }} />
              <YAxis dataKey="state" type="category" axisLine={false} tickLine={false} tick={{ fill:'#94a3b8', fontSize:11 }} width={80} />
              <Tooltip contentStyle={{ background:'rgba(15,22,41,0.95)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:12 }} />
              <Bar dataKey="turnout" fill="#138808" radius={[0,4,4,0]}>
                {STATE_TURNOUT.map((_, i) => <Cell key={i} fill={i < 3 ? '#FF9933' : '#138808'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Bar - party seats */}
        <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
          className="glass rounded-2xl p-6 border border-white/10">
          <h3 className="font-semibold text-white text-lg mb-1">Lok Sabha 2024 — Seat Distribution</h3>
          <p className="text-slate-500 text-xs mb-5">Total 543 seats · Majority: 272</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={PARTY}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="party" axisLine={false} tickLine={false} tick={{ fill:'#94a3b8', fontSize:12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill:'#64748b', fontSize:12 }} />
              <Tooltip contentStyle={{ background:'rgba(15,22,41,0.95)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:12 }} />
              <Bar dataKey="seats" radius={[6,6,0,0]}>
                {PARTY.map((p,i) => <Cell key={i} fill={p.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-3 text-center">
            <div className="h-1 w-full rounded-full bg-white/10 relative">
              <div className="h-1 rounded-full bg-gradient-to-r from-saffron-500 to-saffron-600 absolute" style={{ width:`${(240/543)*100}%` }} />
              <div className="absolute top-1/2 -translate-y-1/2 text-[10px] text-slate-500 right-0 -bottom-5">50% mark: 272</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
