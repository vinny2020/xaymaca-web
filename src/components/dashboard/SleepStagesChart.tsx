'use client'

import { useState, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import GlassCard from '../ui/GlassCard'

const data = [
  { time: '11 PM', awake: 0, rem: 0, light: 20, deep: 0 },
  { time: '11:30', awake: 0, rem: 0, light: 40, deep: 10 },
  { time: '12 AM', awake: 0, rem: 10, light: 30, deep: 30 },
  { time: '12:30', awake: 0, rem: 5, light: 20, deep: 50 },
  { time: '1 AM', awake: 0, rem: 0, light: 15, deep: 60 },
  { time: '1:30', awake: 0, rem: 15, light: 25, deep: 40 },
  { time: '2 AM', awake: 5, rem: 30, light: 30, deep: 20 },
  { time: '2:30', awake: 0, rem: 40, light: 35, deep: 10 },
  { time: '3 AM', awake: 0, rem: 20, light: 40, deep: 25 },
  { time: '3:30', awake: 0, rem: 10, light: 20, deep: 55 },
  { time: '4 AM', awake: 0, rem: 5, light: 15, deep: 60 },
  { time: '4:30', awake: 0, rem: 15, light: 30, deep: 35 },
  { time: '5 AM', awake: 5, rem: 35, light: 35, deep: 15 },
  { time: '5:30', awake: 5, rem: 40, light: 30, deep: 5 },
  { time: '6 AM', awake: 10, rem: 30, light: 40, deep: 0 },
  { time: '6:30', awake: 15, rem: 20, light: 45, deep: 0 },
  { time: '7 AM', awake: 30, rem: 10, light: 30, deep: 0 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null
  return (
    <div className="glass rounded-lg p-3 text-xs">
      <p className="text-gray-400 mb-1">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.name} style={{ color: entry.color }}>
          {entry.name}: {entry.value}%
        </p>
      ))}
    </div>
  )
}

export default function SleepStagesChart() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <GlassCard className="h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm text-gray-400">Sleep Stages</h3>
        <div className="flex gap-3 text-xs">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" />Awake</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-400" />REM</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400" />Light</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500" />Deep</span>
        </div>
      </div>
      <div style={{ width: '100%', height: 220 }}>
        {mounted && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#6b7280' }} interval={3} />
              <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="deep" stackId="1" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.6} />
              <Area type="monotone" dataKey="light" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
              <Area type="monotone" dataKey="rem" stackId="1" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.4} />
              <Area type="monotone" dataKey="awake" stackId="1" stroke="#f87171" fill="#f87171" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </GlassCard>
  )
}
