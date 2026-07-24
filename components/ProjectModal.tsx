'use client'

import { X, Code2, CheckCircle, ArrowRight } from 'lucide-react'
import { Project } from '@/lib/projects-data'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-5xl bg-[#0F172A] border border-[#1E293B] rounded-3xl shadow-spacious overflow-hidden my-8">
        
        <div className="flex items-center justify-between px-8 py-6 border-b border-[#1E293B] bg-[#0A0E17]">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#38BDF8] uppercase font-semibold">
              Case Study • {project.category}
            </span>
            <h3 className="font-title text-3xl text-white font-bold mt-1">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-[#1E293B] text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8 sm:p-10 space-y-10 max-h-[78vh] overflow-y-auto custom-scrollbar">
          
          <p className="text-gray-200 font-sans text-base sm:text-lg font-normal border-l-4 border-[#38BDF8] pl-5 italic">
            {project.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-[#060A17] border border-[#1E293B] space-y-3">
              <span className="text-xs uppercase tracking-wider text-rose-400 font-mono font-bold">
                The Problem
              </span>
              <p className="text-sm text-gray-300 leading-relaxed font-sans">
                {project.problem}
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#060A17] border border-[#1E293B] space-y-3">
              <span className="text-xs uppercase tracking-wider text-[#38BDF8] font-mono font-bold">
                Architectural Solution
              </span>
              <p className="text-sm text-gray-300 leading-relaxed font-sans">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-bold">
              System Architecture Layers
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-sans">
              <div className="p-4 rounded-xl bg-[#060A17] border border-[#1E293B]">
                <div className="text-gray-400 font-mono">Frontend UI</div>
                <div className="text-white font-semibold mt-1 text-sm">{project.architecture.frontend}</div>
              </div>
              <div className="p-4 rounded-xl bg-[#060A17] border border-[#1E293B]">
                <div className="text-gray-400 font-mono">Backend Logic</div>
                <div className="text-white font-semibold mt-1 text-sm">{project.architecture.backend}</div>
              </div>
              <div className="p-4 rounded-xl bg-[#060A17] border border-[#1E293B]">
                <div className="text-gray-400 font-mono">Database Layer</div>
                <div className="text-white font-semibold mt-1 text-sm">{project.architecture.database}</div>
              </div>
              <div className="p-4 rounded-xl bg-[#060A17] border border-[#1E293B]">
                <div className="text-gray-400 font-mono">Integration API</div>
                <div className="text-white font-semibold mt-1 text-sm">{project.architecture.integration}</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h4 className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-bold">
                Key Features Delivered
              </h4>
              <ul className="space-y-3">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
                    <CheckCircle className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-bold">
                Measured Business Impact
              </h4>
              <ul className="space-y-3">
                {project.impact.map((imp, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-300 font-sans leading-relaxed">
                    <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider flex items-center gap-2 font-bold">
                <Code2 className="w-4 h-4" />
                <span>Source Code Sample ({project.codeSnippet.filename})</span>
              </h4>
              <span className="text-[11px] px-2.5 py-0.5 rounded bg-[#1E293B] text-gray-300 font-mono">
                {project.codeSnippet.language}
              </span>
            </div>
            <pre className="p-5 rounded-2xl bg-[#040710] border border-[#1E293B] text-xs font-mono text-sky-300/90 overflow-x-auto leading-relaxed">
              <code>{project.codeSnippet.code}</code>
            </pre>
          </div>

        </div>

        <div className="px-8 py-5 border-t border-[#1E293B] bg-[#0A0E17] flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, i) => (
              <span key={i} className="text-xs px-3 py-1 rounded-md bg-[#1E293B] text-gray-300 font-mono">
                {tech}
              </span>
            ))}
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white font-title font-bold text-xs hover:brightness-110 transition-all"
          >
            Close Case Study
          </button>
        </div>

      </div>
    </div>
  )
}
