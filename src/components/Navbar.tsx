'use client'

import Link from 'next/link'
import { Moon, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Moon className="w-6 h-6 text-accent-purple" />
          <span className="text-lg font-bold gradient-text">SynapSleep</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</a>
          <a href="#preview" className="text-sm text-gray-400 hover:text-white transition-colors">Dashboard</a>
          <a href="#stats" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</a>
          <Link
            href="/dashboard"
            className="px-5 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-accent-purple to-accent-blue text-white hover:opacity-90 transition-opacity"
          >
            Try Dashboard
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-gray-400" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/5"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              <a href="#features" className="text-sm text-gray-400" onClick={() => setMobileOpen(false)}>Features</a>
              <a href="#preview" className="text-sm text-gray-400" onClick={() => setMobileOpen(false)}>Dashboard</a>
              <a href="#stats" className="text-sm text-gray-400" onClick={() => setMobileOpen(false)}>Pricing</a>
              <Link
                href="/dashboard"
                className="px-5 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-accent-purple to-accent-blue text-white text-center"
              >
                Try Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
