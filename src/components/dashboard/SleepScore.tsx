'use client'

import { motion } from 'framer-motion'
import GlassCard from '../ui/GlassCard'

export default function SleepScore() {
  const score = 87
  const circumference = 2 * Math.PI * 70
  const offset = circumference - (score / 100) * circumference

  return (
    <GlassCard className="flex flex-col items-center justify-center">
      <h3 className="text-sm text-gray-400 mb-4">Sleep Score</h3>
      <div className="relative w-44 h-44">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
          {/* Background circle */}
          <circle
            cx="80" cy="80" r="70"
            fill="none"
            stroke="rgba(124,58,237,0.1)"
            strokeWidth="10"
          />
          {/* Score arc */}
          <motion.circle
            cx="80" cy="80" r="70"
            fill="none"
            stroke="url(#scoreGradient)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold">
            {score}
          </span>
          <span className="text-xs text-gray-500">out of 100</span>
        </div>
      </div>
      <div className="mt-4 flex gap-4 text-xs">
        <div className="text-center">
          <div className="text-gray-400">Duration</div>
          <div className="font-semibold">7h 24m</div>
        </div>
        <div className="text-center">
          <div className="text-gray-400">Efficiency</div>
          <div className="font-semibold">92%</div>
        </div>
        <div className="text-center">
          <div className="text-gray-400">Deep Sleep</div>
          <div className="font-semibold">1h 48m</div>
        </div>
      </div>
    </GlassCard>
  )
}
