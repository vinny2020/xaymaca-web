'use client'

import { Heart, Wind, Activity } from 'lucide-react'
import GlassCard from '../ui/GlassCard'

const vitals = [
  { icon: Heart, label: 'Heart Rate', value: '62', unit: 'bpm', color: 'text-red-400', trend: '↓ 3 from avg' },
  { icon: Activity, label: 'SpO2', value: '98', unit: '%', color: 'text-cyan-400', trend: 'Normal range' },
  { icon: Wind, label: 'Respiratory', value: '14', unit: '/min', color: 'text-green-400', trend: 'Stable' },
]

export default function HealthVitals() {
  return (
    <GlassCard>
      <h3 className="text-sm text-gray-400 mb-4">Health Vitals</h3>
      <div className="space-y-4">
        {vitals.map((vital) => (
          <div key={vital.label} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center">
                <vital.icon className={`w-4 h-4 ${vital.color}`} />
              </div>
              <div>
                <div className="text-xs text-gray-500">{vital.label}</div>
                <div className="font-semibold">
                  {vital.value}
                  <span className="text-xs text-gray-500 font-normal ml-1">{vital.unit}</span>
                </div>
              </div>
            </div>
            <span className="text-xs text-gray-500">{vital.trend}</span>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
