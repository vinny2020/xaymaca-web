'use client'

import { motion } from 'framer-motion'
import { Cloud, Shield, GitBranch, Layers, ArrowUpRight } from 'lucide-react'

const expertise = [
  {
    icon: Cloud,
    label: '01',
    title: 'Cloud-Native Architecture',
    description: 'Azure, AWS, Kubernetes, ArgoCD. I design and deploy scalable microservices infrastructure for banking, security, and enterprise platforms.',
    tags: ['AKS', 'ArgoCD', 'Azure', 'Docker'],
  },
  {
    icon: Shield,
    label: '02',
    title: 'Platform & Security Engineering',
    description: 'From Microsoft Defender for Threat Intelligence to SIEM integrations in Azure Sovereign Cloud — I build systems that meet the highest compliance bars.',
    tags: ['MDTI', 'SIEM', 'GDPR', 'Zero Trust'],
  },
  {
    icon: Layers,
    label: '03',
    title: 'Full-Stack Development',
    description: 'Java & Spring Boot on the backend, React on the frontend. End-to-end ownership of features, APIs, and the Microsoft Graph ecosystem.',
    tags: ['Java', 'Spring Boot', 'React', 'OData'],
  },
  {
    icon: GitBranch,
    label: '04',
    title: 'DevOps & Observability',
    description: 'CI/CD pipelines, ARM templates, Datadog dashboards, and Grafana monitoring. I make sure systems stay up — and when they don\'t, I own the PIR.',
    tags: ['Datadog', 'Grafana', 'Azure DevOps', 'Kubernetes'],
  },
]

export default function Features() {
  return (
    <section id="expertise" className="py-32 bg-stone-950 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-900/30 to-stone-950 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="flex items-end justify-between mb-16 border-b border-stone-800 pb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-amber-400" />
              <span className="text-amber-400 text-xs uppercase tracking-[0.3em]">What I Do</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white leading-tight"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              AREAS OF<br />
              <span className="text-amber-400">EXPERTISE</span>
            </h2>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-stone-500 text-sm max-w-xs leading-relaxed">
              Specialized across the full engineering stack — from greenfield architecture to on-call incident response.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-stone-800">
          {expertise.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-stone-950 p-8 group hover:bg-stone-900 transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-stone-700 text-xs font-mono">{item.label}</span>
                <item.icon className="w-5 h-5 text-amber-400 opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>

              <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{item.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed mb-6">{item.description}</p>

              <div className="flex flex-wrap gap-2">
                {item.tags.map(tag => (
                  <span key={tag} className="text-xs text-amber-400/70 border border-amber-400/20 px-2 py-1">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
