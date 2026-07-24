'use client'

import { Briefcase, Download, X } from 'lucide-react'

interface RecruiterBannerProps {
  active: boolean
  onClose: () => void
}

export default function RecruiterBanner({ active, onClose }: RecruiterBannerProps) {
  if (!active) return null

  return (
    <div className="fixed top-20 left-0 right-0 z-30 bg-[#0F172A]/95 border-b border-[#2563EB]/40 backdrop-blur-xl py-5 px-6 sm:px-10 lg:px-12 shadow-spacious animate-fade-in">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-[#2563EB]/20 border border-[#3B82F6]/40 text-[#38BDF8]">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#38BDF8]">
                Recruiter Mode Active
              </span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/10 text-[#38BDF8] border border-[#3B82F6]/30 font-mono">
                1+ Yr SAP ABAP @ Capgemini
              </span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 font-mono">
                Full-Stack (Rust / React / Next)
              </span>
            </div>
            <h4 className="text-white font-title text-base font-semibold mt-1">
              Angi Shah — Enterprise ERP Developer & Full-Stack Engineer
            </h4>
            <p className="text-xs text-gray-300 mt-1 max-w-4xl font-sans leading-relaxed">
              Specialized in OO-ABAP, ALV Grid Reports, Smartforms/Adobe Forms, SAP HANA, BAPIs, SQL Query Tuning (60% performance boost), and high-throughput Rust/React SaaS architectures.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end shrink-0">
          <a
            href="mailto:shahangi1811@gmail.com"
            className="px-4 py-2.5 rounded-xl bg-[#1E293B] text-gray-200 border border-[#334155] hover:border-[#38BDF8] hover:text-white text-xs font-semibold transition-all"
          >
            Direct Inquiry
          </a>
          <button
            onClick={() => alert("Downloading Angi Shah Resume (CV)...")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white font-bold text-xs shadow-cobalt-subtle hover:brightness-110 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download CV</span>
          </button>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white p-2 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  )
}
