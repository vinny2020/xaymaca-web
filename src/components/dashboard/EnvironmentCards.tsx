'use client'

import { Thermometer, Droplets, Volume2, SunDim } from 'lucide-react'
import { motion } from 'framer-motion'
import GlassCard from '../ui/GlassCard'

const envData = [
  { icon: Thermometer, label: 'Temperature', value: '21', unit: '°C', status: 'Optimal', color: 'text-orange-400', bg: 'bg-orange-400/10' },
  { icon: Droplets, label: 'Humidity', value: '45', unit: '%', status: 'Good', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { icon: Volume2, label: 'Noise Level', value: '32', unit: 'dB', status: 'Quiet', color: 'text-green-400', bg: 'bg-green-400/10' },
  { icon: SunDim, label: 'Light Level', value: 'Dark', unit: '', status: 'Ideal', color: 'text-purple-400', bg: 'bg-purple-400/10' },
]

export default function EnvironmentCards() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {envData.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
        >
          <GlassCard>
            <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center mb-3`}>
              <item.icon className={`w-4 h-4 ${item.color}`} />
            </div>
            <div className="text-xs text-gray-500 mb-1">{item.label}</div>
            <div className="text-xl font-bold">
              {item.value}
              {item.unit && <span className="text-sm text-gray-500 font-normal ml-0.5">{item.unit}</span>}
            </div>
            <div className={`text-xs mt-1 ${item.color}`}>{item.status}</div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  )
}
