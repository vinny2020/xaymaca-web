'use client'

import { Sparkles, TrendingUp, Moon, Thermometer } from 'lucide-react'
import GlassCard from '../ui/GlassCard'

const insights = [
  {
    icon: TrendingUp,
    text: 'Your deep sleep increased by 12% this week. Keep your current bedtime routine.',
    type: 'positive',
  },
  {
    icon: Thermometer,
    text: 'Room temperature was 2°C above optimal between 2-4 AM. Consider lowering your thermostat.',
    type: 'suggestion',
  },
  {
    icon: Moon,
    text: 'Your sleep latency averages 18 minutes. Try reducing screen time 30 min before bed.',
    type: 'suggestion',
  },
]

export default function AIInsights() {
  return (
    <GlassCard>
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-accent-purple" />
        <h3 className="text-sm text-gray-400">AI Insights</h3>
      </div>
      <div className="space-y-3">
        {insights.map((insight, i) => (
          <div
            key={i}
            className="flex gap-3 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] transition-colors"
          >
            <insight.icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
              insight.type === 'positive' ? 'text-green-400' : 'text-amber-400'
            }`} />
            <p className="text-sm text-gray-300 leading-relaxed">{insight.text}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
