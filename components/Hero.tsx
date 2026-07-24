'use client'

import { ArrowRight, Briefcase } from 'lucide-react'
import { RESUME_DATA } from '@/lib/cv-data'

interface HeroProps {
  onToggleRecruiter: () => void
}

export default function Hero({ onToggleRecruiter }: HeroProps) {
  return (
    <section className="relative min-h-[92vh] pt-40 pb-32 flex items-center justify-center overflow-hidden bg-sapphire-radial">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 w-full z-10">
        <div className="max-w-5xl mx-auto text-center space-y-10">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#0F172A]/90 border border-[#3B82F6]/40 backdrop-blur-md shadow-cobalt-subtle animate-fade-in">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#38BDF8]"></span>
            </span>
            <span className="text-xs font-mono font-semibold tracking-wider uppercase text-[#38BDF8]">
              Software Engineer @ Capgemini • SAP & Full-Stack
            </span>
          </div>

          {/* Massive Headline */}
          <h1 className="font-title text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white font-bold leading-[1.08]">
            Architecting Scalable Systems with{' '}
            <span className="bg-gradient-to-r from-white via-[#60A5FA] to-[#38BDF8] bg-clip-text text-transparent italic">
              Enterprise SAP & Full-Stack
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-gray-300 font-sans text-lg sm:text-xl max-w-3xl mx-auto font-light leading-relaxed">
            High-performance engineering bridging enterprise SAP ABAP on HANA modules with modern Rust microservices, Next.js, and high-concurrency web platforms.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-5 pt-4">
            <a
              href="#projects"
              className="group flex items-center gap-3.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#38BDF8] text-white font-title font-bold text-sm shadow-cobalt-glow hover:brightness-110 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>Explore Engineering Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={onToggleRecruiter}
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-[#0F172A] text-gray-200 border border-[#1E293B] hover:border-[#38BDF8] hover:text-white font-title font-semibold text-sm transition-all duration-300"
            >
              <Briefcase className="w-4 h-4 text-[#38BDF8]" />
              <span>Recruiter View & CV</span>
            </button>
          </div>

          {/* Key Metrics Grid */}
          <div className="pt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {RESUME_DATA.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0F172A]/80 border border-[#1E293B] hover:border-[#38BDF8]/50 backdrop-blur-md transition-all duration-300 shadow-spacious group"
              >
                <div className="font-title text-4xl text-[#38BDF8] font-bold group-hover:scale-105 transition-transform origin-left">
                  {metric.value}
                </div>
                <div className="text-sm font-title font-semibold text-white mt-2">
                  {metric.label}
                </div>
                <div className="text-xs text-gray-400 mt-1 font-sans leading-relaxed">
                  {metric.description}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent" />
    </section>
  )
}
