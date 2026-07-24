'use client'

import { Layers, Database, Code, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { RESUME_DATA } from '@/lib/cv-data'

export default function SkillsMatrix() {
  const categoryIcons: Record<string, any> = {
    "SAP ABAP Core & Enterprise": Layers,
    "SAP HANA & Database": Database,
    "Full-Stack Web & Cloud": Code,
    "Forms, Integration & DevOps": ShieldCheck,
  }

  return (
    <section id="skills" className="py-36 bg-[#0A0E17] border-t border-[#1E293B] relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#3B82F6]/30 text-[#38BDF8] text-xs font-mono">
            <Layers className="w-4 h-4" />
            <span>TECHNICAL CAPABILITIES MATRIX</span>
          </div>
          <h2 className="font-title text-4xl sm:text-6xl text-white font-bold tracking-tight">
            Domain Stack & Proficiency
          </h2>
          <p className="text-gray-300 text-base sm:text-lg font-sans font-light leading-relaxed">
            Engineered across mission-critical SAP ERP enterprise environments and modern high-concurrency cloud technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {RESUME_DATA.skills.map((group, idx) => {
            const IconComponent = categoryIcons[group.category] || Code
            return (
              <div
                key={idx}
                className="p-8 sm:p-10 rounded-3xl bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/50 transition-all duration-300 shadow-spacious group"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-4 rounded-2xl bg-[#060A17] border border-[#1E293B] text-[#38BDF8] group-hover:scale-110 transition-transform">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-title text-2xl text-white font-bold group-hover:text-[#38BDF8] transition-colors">
                      {group.category}
                    </h3>
                    <span className="text-xs text-gray-400 font-mono">
                      {group.items.length} Production Technologies
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#060A17] text-gray-200 border border-[#1E293B] hover:border-[#38BDF8]/60 hover:text-white text-xs font-mono transition-all"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
