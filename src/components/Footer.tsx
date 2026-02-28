import Link from 'next/link'
import { Moon, Github, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="stats" className="border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 text-center">
          {[
            { value: '500K+', label: 'Active Users' },
            { value: '10M+', label: 'Nights Analyzed' },
            { value: '32%', label: 'Avg. Sleep Improvement' },
            { value: '4.9/5', label: 'User Rating' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Moon className="w-5 h-5 text-accent-purple" />
            <span className="font-semibold gradient-text">SynapSleep</span>
          </div>

          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          </div>

          <div className="flex gap-4">
            <Github className="w-5 h-5 text-gray-500 hover:text-white transition-colors cursor-pointer" />
            <Twitter className="w-5 h-5 text-gray-500 hover:text-white transition-colors cursor-pointer" />
          </div>
        </div>

        <div className="text-center text-xs text-gray-600 mt-8">
          &copy; 2026 SynapSleep. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
