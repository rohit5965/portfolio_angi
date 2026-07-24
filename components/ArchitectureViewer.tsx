'use client'

import { useState } from 'react'
import { Cpu, Shield, Zap } from 'lucide-react'

export default function ArchitectureViewer() {
  const [activeArch, setActiveArch] = useState<'sap' | 'web'>('sap')

  return (
    <section id="architecture" className="py-36 bg-[#0A0E17] border-t border-[#1E293B] relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#3B82F6]/30 text-[#38BDF8] text-xs font-mono">
            <Cpu className="w-4 h-4" />
            <span>INTERACTIVE SYSTEM DESIGN</span>
          </div>
          <h2 className="font-title text-4xl sm:text-6xl text-white font-bold tracking-tight">
            Enterprise & SaaS Architecture
          </h2>
          <p className="text-gray-300 text-base sm:text-lg font-sans font-light leading-relaxed">
            Interactive blueprints demonstrating request flow, state management, database query optimization, and clean core integration.
          </p>

          <div className="inline-flex items-center p-1.5 rounded-full bg-[#0F172A] border border-[#1E293B] mt-6">
            <button
              onClick={() => setActiveArch('sap')}
              className={`px-6 py-2.5 rounded-full text-xs font-title font-bold transition-all ${
                activeArch === 'sap'
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white shadow-cobalt-subtle'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Enterprise SAP Architecture
            </button>
            <button
              onClick={() => setActiveArch('web')}
              className={`px-6 py-2.5 rounded-full text-xs font-title font-bold transition-all ${
                activeArch === 'web'
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white shadow-cobalt-subtle'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Full-Stack SaaS Architecture
            </button>
          </div>
        </div>

        <div className="bg-[#0F172A] border border-[#1E293B] rounded-3xl p-8 sm:p-12 shadow-spacious relative overflow-hidden">
          
          {activeArch === 'sap' ? (
            <div className="space-y-10 animate-fade-in">
              <div className="flex items-center justify-between border-b border-[#1E293B] pb-5 flex-wrap gap-3">
                <div>
                  <span className="text-xs font-mono text-[#38BDF8] uppercase font-bold">Architecture Blueprint #1</span>
                  <h3 className="font-title text-2xl text-white font-bold mt-1">
                    SAP S/4HANA Clean Core & Extension Engine
                  </h3>
                </div>
                <div className="text-xs font-mono text-gray-300 bg-[#060A17] px-4 py-2 rounded-xl border border-[#1E293B]">
                  Target SLA: 99.99% Availability • 60% Query Tuning
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                <div className="p-6 rounded-2xl bg-[#060A17] border border-[#1E293B] relative group hover:border-[#38BDF8] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-[#2563EB]/20 text-[#38BDF8] flex items-center justify-center font-mono text-sm font-bold mb-4">
                    01
                  </div>
                  <h4 className="text-base font-title font-bold text-white">Client / Fiori Layer</h4>
                  <p className="text-xs text-gray-300 mt-2 font-sans leading-relaxed">
                    SAP GUI, React Web Portals, & Fiori Apps using OData / REST protocols.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#060A17] border border-[#1E293B] relative group hover:border-[#38BDF8] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-[#2563EB]/20 text-[#38BDF8] flex items-center justify-center font-mono text-sm font-bold mb-4">
                    02
                  </div>
                  <h4 className="text-base font-title font-bold text-white">Gateway & RFC / BAPIs</h4>
                  <p className="text-xs text-gray-300 mt-2 font-sans leading-relaxed">
                    BAPI_SALESORDER_CREATE, IDoc Inbound/Outbound processing & Web Services.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#060A17] border border-[#1E293B] relative group hover:border-[#38BDF8] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-[#2563EB]/20 text-[#38BDF8] flex items-center justify-center font-mono text-sm font-bold mb-4">
                    03
                  </div>
                  <h4 className="text-base font-title font-bold text-white">OO-ABAP Logic Engine</h4>
                  <p className="text-xs text-gray-300 mt-2 font-sans leading-relaxed">
                    `CL_GUI_ALV_GRID`, BAdI hooks, User Exits, & Adobe Form job processing.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#060A17] border border-[#1E293B] relative group hover:border-[#38BDF8] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-[#2563EB]/20 text-[#38BDF8] flex items-center justify-center font-mono text-sm font-bold mb-4">
                    04
                  </div>
                  <h4 className="text-base font-title font-bold text-white">SAP HANA In-Memory DB</h4>
                  <p className="text-xs text-gray-300 mt-2 font-sans leading-relaxed">
                    CDS Views, AMDP SQLScript acceleration & index optimization.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#060A17] border border-[#1E293B] text-xs text-gray-300 flex items-center gap-4">
                <Shield className="w-6 h-6 text-[#38BDF8] shrink-0" />
                <span className="leading-relaxed">
                  <strong className="text-white">Clean Core Strategy:</strong> Core SAP tables remain untouched. All custom business rules are encapsulated in decoupled OO-ABAP classes and BAdI implementations for total upgrade resilience.
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-10 animate-fade-in">
              <div className="flex items-center justify-between border-b border-[#1E293B] pb-5 flex-wrap gap-3">
                <div>
                  <span className="text-xs font-mono text-[#38BDF8] uppercase font-bold">Architecture Blueprint #2</span>
                  <h3 className="font-title text-2xl text-white font-bold mt-1">
                    Full-Stack Next.js 14, Rust Microservice & Cloud Database
                  </h3>
                </div>
                <div className="text-xs font-mono text-gray-300 bg-[#060A17] px-4 py-2 rounded-xl border border-[#1E293B]">
                  Target Latency: &lt; 50ms Edge • Sub-carat Precision
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                <div className="p-6 rounded-2xl bg-[#060A17] border border-[#1E293B] relative group hover:border-[#38BDF8] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-mono text-sm font-bold mb-4">
                    01
                  </div>
                  <h4 className="text-base font-title font-bold text-white">Next.js App Router UI</h4>
                  <p className="text-xs text-gray-300 mt-2 font-sans leading-relaxed">
                    React 18 SSR, Tailwind CSS glassmorphic cards, & WebSockets feed.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#060A17] border border-[#1E293B] relative group hover:border-[#38BDF8] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-mono text-sm font-bold mb-4">
                    02
                  </div>
                  <h4 className="text-base font-title font-bold text-white">Edge Serverless API</h4>
                  <p className="text-xs text-gray-300 mt-2 font-sans leading-relaxed">
                    Vercel Edge Functions, OAuth2 security & PDF watermark engine.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#060A17] border border-[#1E293B] relative group hover:border-[#38BDF8] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-mono text-sm font-bold mb-4">
                    03
                  </div>
                  <h4 className="text-base font-title font-bold text-white">Rust Microservice</h4>
                  <p className="text-xs text-gray-300 mt-2 font-sans leading-relaxed">
                    Actix-web engine for micro-carat diamond yield & scale math.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#060A17] border border-[#1E293B] relative group hover:border-[#38BDF8] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-mono text-sm font-bold mb-4">
                    04
                  </div>
                  <h4 className="text-base font-title font-bold text-white">Postgres & S3 Cloud</h4>
                  <p className="text-xs text-gray-300 mt-2 font-sans leading-relaxed">
                    Relational storage with row-level security & presigned S3 URLs.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#060A17] border border-[#1E293B] text-xs text-gray-300 flex items-center gap-4">
                <Zap className="w-6 h-6 text-[#38BDF8] shrink-0" />
                <span className="leading-relaxed">
                  <strong className="text-white">High Performance & Safety:</strong> Combines Rust's memory-safe concurrency for high-precision calculations with Next.js edge caching and cloud resilience.
                </span>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  )
}
