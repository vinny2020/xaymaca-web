'use client'

import { motion } from 'framer-motion'

const timeline = [
  {
    period: '2025 — Present',
    company: 'Backbase',
    role: 'Senior Software Engineer',
    highlight: 'Cloud-native banking on AKS. GitOps via ArgoCD, observability with Datadog & Grafana for mission-critical financial infrastructure.',
    accent: true,
  },
  {
    period: '2021 — 2025',
    company: 'Microsoft',
    role: 'Senior SWE & Site Reliability Engineer',
    highlight: 'Built Microsoft Defender for Threat Intelligence. Led sovereign cloud integrations, AI/ML streaming pipelines, and SIEM deployments across Azure China and US Gov clouds.',
    accent: false,
  },
  {
    period: '2017 — 2021',
    company: 'Backbase USA',
    role: 'Senior Software Engineer',
    highlight: 'Helped traditional banks compete with fintech. Microservices with Java + Spring Boot on Azure and AWS. Third-party financial API integrations.',
    accent: false,
  },
  {
    period: '2016 — 2017',
    company: 'Cox Automotive',
    role: 'Senior Messaging Engineer',
    highlight: 'Engineered clustered ActiveMQ systems for enterprise-critical transaction messaging. Automated with Puppet & Splunk Cloud.',
    accent: false,
  },
  {
    period: '2011 — 2014',
    company: 'Arnold Media',
    role: 'Team Lead & Architect',
    highlight: 'Built out the entire Java dev team at Sharecare from the ground up. Architected Forbes Travel Guide\'s luxury platform. Saved $72K/yr via CMS optimization.',
    accent: false,
  },
]

export default function WorkHistory() {
  return (
    <section id="work" className="py-32 bg-stone-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-400/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-amber-400" />
          <span className="text-amber-400 text-xs uppercase tracking-[0.3em]">Experience</span>
        </div>
        <h2 className="text-5xl md:text-6xl font-black text-white mb-16 leading-tight"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          WHERE I'VE<br />
          <span className="text-amber-400">SHIPPED</span>
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-[200px] top-0 bottom-0 w-px bg-stone-700" />

          <div className="flex flex-col gap-0">
            {timeline.map((item, i) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-0 group ${i !== timeline.length - 1 ? 'border-b border-stone-800' : ''}`}
              >
                {/* Period */}
                <div className="md:w-[200px] shrink-0 pt-8 pb-8 pr-8 text-right hidden md:block">
                  <span className="text-stone-600 text-xs font-mono">{item.period}</span>
                </div>

                {/* Dot */}
                <div className={`absolute left-0 md:left-[200px] top-10 w-2 h-2 rounded-full -translate-x-1/2 border ${item.accent ? 'bg-amber-400 border-amber-400' : 'bg-stone-950 border-stone-600 group-hover:border-amber-400 transition-colors'}`} />

                {/* Content */}
                <div className="pl-8 pt-8 pb-8 flex-1">
                  <div className="text-xs font-mono text-stone-600 mb-1 md:hidden">{item.period}</div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className={`text-xl font-bold ${item.accent ? 'text-amber-400' : 'text-white group-hover:text-amber-400 transition-colors'}`}>
                      {item.company}
                    </span>
                  </div>
                  <div className="text-stone-500 text-xs uppercase tracking-widest mb-3">{item.role}</div>
                  <p className="text-stone-400 text-sm leading-relaxed max-w-2xl">{item.highlight}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Community callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 border border-amber-400/20 bg-amber-400/5 p-8 flex flex-col md:flex-row gap-6 items-start"
        >
          <div className="text-5xl font-black text-amber-400/30 shrink-0"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            AJUG
          </div>
          <div>
            <div className="text-white font-bold mb-1">Atlanta Java Users Group — Board Member & DevNexus Chair</div>
            <p className="text-stone-400 text-sm leading-relaxed">
              12+ years co-organizing the largest Java conference in the US. Monthly meetups, global speakers, thousands of developers. Community is in the DNA of everything I build.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
