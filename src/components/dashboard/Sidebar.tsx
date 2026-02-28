'use client'

import Link from 'next/link'
import { Moon, LayoutDashboard, BedDouble, CloudSun, HeartPulse, Settings, ChevronLeft } from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', active: true },
  { icon: BedDouble, label: 'Sleep' },
  { icon: CloudSun, label: 'Environment' },
  { icon: HeartPulse, label: 'Health' },
  { icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`hidden lg:flex flex-col h-screen sticky top-0 glass border-r border-white/5 transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between p-5">
        <Link href="/" className="flex items-center gap-2">
          <Moon className="w-6 h-6 text-accent-purple flex-shrink-0" />
          {!collapsed && <span className="font-bold gradient-text">SynapSleep</span>}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-500 hover:text-white transition-colors"
        >
          <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-colors ${
              item.active
                ? 'bg-gradient-to-r from-accent-purple/20 to-accent-blue/10 text-white'
                : 'text-gray-500 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4">
        {!collapsed && (
          <div className="glass rounded-xl p-4 text-center">
            <p className="text-xs text-gray-400 mb-2">Upgrade to Pro</p>
            <button className="w-full py-2 rounded-lg text-xs font-medium bg-gradient-to-r from-accent-purple to-accent-blue text-white">
              Go Premium
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}
