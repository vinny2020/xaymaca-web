'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden bg-stone-950">
      {/* Textured background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Diagonal amber accent line */}
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-amber-400/20 to-transparent" />

      {/* Large decorative text behind */}
      <div
        className="absolute bottom-0 left-0 text-[20vw] font-black text-amber-400/[0.03] leading-none pointer-events-none select-none"
        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
      >
        XAY<br />MACA
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-amber-400" />
              <span className="text-amber-400 text-xs uppercase tracking-[0.3em] font-medium">Atlanta, GA — Available for Consulting</span>
            </div>

            <h1 className="text-6xl md:text-7xl xl:text-8xl font-black leading-[0.9] tracking-tight mb-8 text-white"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              BUILD<br />
              <span className="text-amber-400">SMARTER.</span><br />
              SHIP<br />FASTER.
            </h1>

            <p className="text-stone-400 text-lg leading-relaxed max-w-md mb-10">
              15 years of cloud-native architecture, platform engineering, and full-stack development.
              From Microsoft Defender to Backbase banking — I build systems that scale.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-amber-400 text-stone-950 font-bold uppercase tracking-widest text-sm hover:bg-amber-300 transition-colors"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center px-8 py-4 border border-stone-700 text-stone-400 font-medium uppercase tracking-widest text-sm hover:border-stone-500 hover:text-white transition-colors"
              >
                See My Work
              </a>
            </div>
          </motion.div>

          {/* Right: Stats card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            {/* Big stat */}
            <div className="border border-stone-800 bg-stone-900/50 p-8">
              <div className="text-7xl font-black text-amber-400 leading-none mb-2"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                15+
              </div>
              <div className="text-stone-400 uppercase tracking-widest text-sm">Years Engineering Experience</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-stone-800 bg-stone-900/50 p-6">
                <div className="text-4xl font-black text-white mb-1"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  MSFT
                </div>
                <div className="text-stone-500 text-xs uppercase tracking-widest">Microsoft Alumni<br />2021 – 2025</div>
              </div>
              <div className="border border-stone-800 bg-stone-900/50 p-6">
                <div className="text-4xl font-black text-white mb-1"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  12YR
                </div>
                <div className="text-stone-500 text-xs uppercase tracking-widest">DevNexus Chair<br />Largest Java Conf in US</div>
              </div>
              <div className="border border-stone-800 bg-stone-900/50 p-6 col-span-2">
                <div className="text-xs uppercase tracking-widest text-amber-400 mb-3">Current Stack</div>
                <div className="flex flex-wrap gap-2">
                  {['Java', 'Spring Boot', 'Kubernetes', 'Azure', 'React', 'ArgoCD', 'Datadog'].map(t => (
                    <span key={t} className="text-xs text-stone-300 bg-stone-800 px-2 py-1 border border-stone-700">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
