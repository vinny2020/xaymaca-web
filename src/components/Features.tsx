'use client'

import { Brain, Thermometer, HeartPulse, Lightbulb } from 'lucide-react'
import GlassCard from './ui/GlassCard'

const features = [
  {
    icon: Brain,
    title: 'AI Sleep Analysis',
    description: 'Advanced machine learning algorithms analyze your sleep patterns to identify areas for improvement.',
    color: 'text-purple-400',
  },
  {
    icon: Thermometer,
    title: 'Environment Monitoring',
    description: 'Real-time tracking of temperature, humidity, noise, and light levels in your sleep environment.',
    color: 'text-blue-400',
  },
  {
    icon: HeartPulse,
    title: 'Health Vitals',
    description: 'Continuous monitoring of heart rate, blood oxygen, and respiratory rate throughout the night.',
    color: 'text-cyan-400',
  },
  {
    icon: Lightbulb,
    title: 'Smart Recommendations',
    description: 'Personalized suggestions powered by AI to optimize your sleep quality and daily energy levels.',
    color: 'text-amber-400',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need for <span className="gradient-text">better sleep</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Our comprehensive suite of tools works together to understand and improve your sleep quality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <GlassCard key={feature.title} hover className="h-full">
              <feature.icon className={`w-10 h-10 ${feature.color} mb-4`} />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
