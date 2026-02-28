'use client'

import { Bell, Search } from 'lucide-react'
import Sidebar from '@/components/dashboard/Sidebar'
import SleepScore from '@/components/dashboard/SleepScore'
import SleepStagesChart from '@/components/dashboard/SleepStagesChart'
import EnvironmentCards from '@/components/dashboard/EnvironmentCards'
import HealthVitals from '@/components/dashboard/HealthVitals'
import AIInsights from '@/components/dashboard/AIInsights'
import WeeklyTrend from '@/components/dashboard/WeeklyTrend'

export default function Dashboard() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">Good Morning, Alex</h1>
            <p className="text-xs text-gray-500">Thursday, Feb 27, 2026</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 glass rounded-xl px-3 py-2">
              <Search className="w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-sm outline-none w-40 placeholder:text-gray-600"
              />
            </div>
            <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
              <Bell className="w-5 h-5 text-gray-400" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-purple rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-sm font-medium">
              A
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <main className="p-6 space-y-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column: Sleep Score */}
            <SleepScore />

            {/* Right column: Sleep Stages Chart */}
            <div className="lg:col-span-2">
              <SleepStagesChart />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Environment */}
            <EnvironmentCards />

            {/* Health Vitals */}
            <HealthVitals />

            {/* AI Insights */}
            <AIInsights />
          </div>

          {/* Weekly Trend - full width */}
          <WeeklyTrend />
        </main>
      </div>
    </div>
  )
}
