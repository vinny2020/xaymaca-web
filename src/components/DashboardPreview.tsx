'use client'

import Link from 'next/link'
import { ArrowRight, Moon, Heart, Droplets, ThermometerSun } from 'lucide-react'
import GlassCard from './ui/GlassCard'

export default function DashboardPreview() {
  return (
    <section id="preview" className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-purple/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Your sleep, <span className="gradient-text">visualized</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A beautiful dashboard that makes understanding your sleep data effortless.
          </p>
        </div>

        <div className="glass rounded-3xl p-6 md:p-8 glow-purple">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { icon: Moon, label: 'Sleep Score', value: '87', unit: '/100', color: 'text-purple-400' },
              { icon: Heart, label: 'Heart Rate', value: '62', unit: 'bpm', color: 'text-red-400' },
              { icon: ThermometerSun, label: 'Room Temp', value: '21', unit: '°C', color: 'text-orange-400' },
              { icon: Droplets, label: 'Humidity', value: '45', unit: '%', color: 'text-blue-400' },
            ].map((card) => (
              <GlassCard key={card.label}>
                <card.icon className={`w-5 h-5 ${card.color} mb-2`} />
                <div className="text-xs text-gray-500 mb-1">{card.label}</div>
                <div className="text-2xl font-bold">
                  {card.value}
                  <span className="text-sm text-gray-500 font-normal">{card.unit}</span>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Mock chart area */}
          <div className="glass rounded-2xl p-6 mb-6">
            <div className="text-sm text-gray-400 mb-4">Sleep Stages — Last Night</div>
            <div className="flex items-end gap-1 h-32">
              {Array.from({ length: 48 }).map((_, i) => {
                const heights = [20, 30, 45, 60, 80, 95, 100, 90, 75, 55, 40, 30]
                const h = heights[i % 12]
                const isDeep = h > 70
                return (
                  <div
                    key={i}
                    className="flex-1 rounded-t"
                    style={{
                      height: `${h}%`,
                      background: isDeep
                        ? 'linear-gradient(to top, #7c3aed, #3b82f6)'
                        : 'linear-gradient(to top, rgba(124,58,237,0.3), rgba(59,130,246,0.3))',
                    }}
                  />
                )
              })}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-600">
              <span>11 PM</span>
              <span>2 AM</span>
              <span>5 AM</span>
              <span>7 AM</span>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium bg-gradient-to-r from-accent-purple to-accent-blue text-white hover:opacity-90 transition-opacity"
            >
              Explore Full Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
