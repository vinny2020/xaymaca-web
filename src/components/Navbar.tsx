'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/80 backdrop-blur-md border-b border-amber-400/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-2xl font-black tracking-tighter text-amber-400" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}>
            XAYMACA
          </span>
          <span className="text-xs text-stone-500 uppercase tracking-widest hidden sm:block">Software Consulting</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm text-stone-400 hover:text-amber-400 transition-colors tracking-wide uppercase text-xs">About</a>
          <a href="#expertise" className="text-sm text-stone-400 hover:text-amber-400 transition-colors tracking-wide uppercase text-xs">Expertise</a>
          <a href="#work" className="text-sm text-stone-400 hover:text-amber-400 transition-colors tracking-wide uppercase text-xs">Work</a>
          <a
            href="#contact"
            className="px-5 py-2 rounded-none text-sm font-bold uppercase tracking-widest border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-stone-950 transition-all duration-200"
          >
            Work With Me
          </a>
        </div>

        <button className="md:hidden text-stone-400" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-stone-950 border-t border-amber-400/10"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              <a href="#about" className="text-sm text-stone-400 uppercase tracking-widest" onClick={() => setMobileOpen(false)}>About</a>
              <a href="#expertise" className="text-sm text-stone-400 uppercase tracking-widest" onClick={() => setMobileOpen(false)}>Expertise</a>
              <a href="#work" className="text-sm text-stone-400 uppercase tracking-widest" onClick={() => setMobileOpen(false)}>Work</a>
              <a href="#contact" className="px-5 py-2 text-sm font-bold uppercase tracking-widest border border-amber-400 text-amber-400 text-center">
                Work With Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
