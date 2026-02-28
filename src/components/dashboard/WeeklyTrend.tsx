'use client'

import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import GlassCard from '../ui/GlassCard'

const data = [
  { day: 'Mon', hours: 6.5, score: 72 },
  { day: 'Tue', hours: 7.2, score: 80 },
  { day: 'Wed', hours: 7.8, score: 85 },
  { day: 'Thu', hours: 6.9, score: 76 },
  { day: 'Fri', hours: 8.1, score: 90 },
  { day: 'Sat', hours: 7.5, score: 84 },
  { day: 'Sun', hours: 7.4, score: 87 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null
  return (
    <div className="glass rounded-lg p-3 text-xs">
      <p className="text-gray-400 mb-1">{label}</p>
      <p className="text-purple-400">{payload[0]?.value}h sleep</p>
      <p className="text-blue-400">Score: {payload[1]?.value}</p>
    </div>
  )
}

export default function WeeklyTrend() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <GlassCard>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm text-gray-400">Weekly Trend</h3>
        <div className="flex gap-3 text-xs">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500" />Duration</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-400" />Score</span>
        </div>
      </div>
      <div style={{ width: '100%', height: 200 }}>
        {mounted && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#6b7280' }} />
              <YAxis yAxisId="hours" tick={{ fontSize: 11, fill: '#6b7280' }} domain={[5, 10]} />
              <YAxis yAxisId="score" orientation="right" tick={{ fontSize: 11, fill: '#6b7280' }} domain={[50, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Line yAxisId="hours" type="monotone" dataKey="hours" stroke="#7c3aed" strokeWidth={2} dot={{ fill: '#7c3aed', r: 4 }} />
              <Line yAxisId="score" type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </GlassCard>
  )
}
