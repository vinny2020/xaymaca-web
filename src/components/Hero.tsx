'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-accent-blue/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-gray-400 mb-8">
            <Sparkles className="w-4 h-4 text-accent-purple" />
            AI-Powered Sleep Optimization
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Sleep Smarter
            <br />
            <span className="gradient-text">with AI</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Track your sleep environment, monitor health vitals, and receive
            personalized AI recommendations for the perfect night&apos;s rest.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-medium bg-gradient-to-r from-accent-purple to-accent-blue text-white hover:opacity-90 transition-opacity text-lg"
            >
              Try Dashboard
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center px-8 py-4 rounded-2xl font-medium glass text-gray-300 hover:text-white transition-colors text-lg"
            >
              Learn More
            </a>
          </div>
        </motion.div>

        {/* Floating stats */}
        <motion.div
          className="mt-20 grid grid-cols-3 gap-4 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {[
            { value: '10M+', label: 'Nights Tracked' },
            { value: '94%', label: 'Sleep Improvement' },
            { value: '4.9', label: 'App Rating' },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-4">
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
