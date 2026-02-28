import { Github, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer>
      {/* Contact CTA */}
      <section id="contact" className="py-32 bg-stone-950 relative overflow-hidden">
        {/* Big decorative text */}
        <div
          className="absolute bottom-0 left-0 text-[25vw] font-black text-white/[0.02] leading-none pointer-events-none select-none"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          LET'S GO
        </div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-amber-400" />
            <span className="text-amber-400 text-xs uppercase tracking-[0.3em]">Get In Touch</span>
          </div>

          <h2
            className="text-6xl md:text-8xl font-black text-white leading-none mb-8"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            READY TO<br />
            <span className="text-amber-400">BUILD?</span>
          </h2>

          <p className="text-stone-400 text-lg max-w-xl leading-relaxed mb-12">
            Whether you need cloud architecture, a full-stack product, or an engineering partner who's seen it all — let's talk.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a
              href="mailto:xaymaca@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 bg-amber-400 text-stone-950 font-bold uppercase tracking-widest text-sm hover:bg-amber-300 transition-colors"
            >
              <Mail className="w-4 h-4" />
              xaymaca@gmail.com
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-stone-800 border border-stone-800">
            {[
              { value: '15+', label: 'Years Experience' },
              { value: '3×', label: 'Backbase + Microsoft' },
              { value: '12yr', label: 'DevNexus Chair' },
              { value: 'ATL', label: 'Based in Atlanta' },
            ].map(stat => (
              <div key={stat.label} className="bg-stone-950 p-6 text-center">
                <div
                  className="text-3xl font-black text-amber-400"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {stat.value}
                </div>
                <div className="text-stone-600 text-xs uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar */}
      <div className="bg-stone-950 border-t border-stone-900 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <span
            className="text-xl font-black text-stone-700"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            XAYMACA SOFTWARE CONSULTING
          </span>
          <div className="flex items-center gap-4">
            <a href="https://github.com/vinny2020" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 text-stone-600 hover:text-white transition-colors" />
            </a>
            <span className="text-stone-700 text-xs">© 2025 Vincent Stoessel</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
