'use client'

import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Eye, Code2 } from 'lucide-react'
import { PROJECTS_DATA, Project } from '@/lib/projects-data'
import ProjectModal from './ProjectModal'

export default function FeaturedProjects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  const categories = ['All', 'Enterprise ERP', 'SaaS Platform', 'Full-Stack Web', 'E-Commerce']

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === selectedCategory)

  return (
    <section id="projects" className="py-36 bg-[#060A17] relative border-t border-[#1E293B]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#3B82F6]/30 text-[#38BDF8] text-xs font-mono mb-4">
              <Code2 className="w-4 h-4" />
              <span>SELECTED CASE STUDIES</span>
            </div>
            <h2 className="font-title text-4xl sm:text-6xl text-white font-bold tracking-tight">
              High-Impact Engineering
            </h2>
            <p className="text-gray-300 text-base sm:text-lg font-sans mt-3 max-w-2xl font-light leading-relaxed">
              From enterprise SAP ABAP on HANA modules to low-latency Rust microservices and Next.js platforms.
            </p>
          </div>

          {/* Filter Categories */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-2 custom-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-title font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white shadow-cobalt-subtle'
                    : 'bg-[#0F172A] text-gray-300 hover:text-white border border-[#1E293B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="group relative bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/60 rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-spacious flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 w-full bg-gradient-to-br from-[#15213D] via-[#0F172A] to-[#0A0E17] p-8 flex flex-col justify-between overflow-hidden border-b border-[#1E293B]">
                  <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-[#2563EB]/15 rounded-full blur-3xl group-hover:bg-[#2563EB]/30 transition-all duration-500" />
                  
                  <div className="flex items-center justify-between z-10">
                    <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-[#060A17]/80 text-[#38BDF8] border border-[#3B82F6]/30 font-semibold">
                      {project.category}
                    </span>
                    <span className="p-2.5 rounded-full bg-[#060A17]/60 text-gray-400 group-hover:text-[#38BDF8] group-hover:bg-[#060A17] transition-all">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>

                  <div className="z-10">
                    <h3 className="font-title text-2xl text-white font-bold group-hover:text-[#38BDF8] transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="p-8 space-y-5">
                  <p className="text-sm text-gray-300 font-sans leading-relaxed line-clamp-3">
                    {project.subtitle}
                  </p>

                  <div className="p-4 rounded-2xl bg-[#060A17] border border-[#1E293B] text-xs text-emerald-400 font-mono flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{project.impact[0]}</span>
                  </div>
                </div>
              </div>

              <div className="p-8 pt-0 space-y-5">
                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-md bg-[#162238] text-gray-300 border border-[#233454] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="text-xs px-2.5 py-1 rounded-md bg-[#162238] text-gray-400 font-mono">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                <div className="pt-3 border-t border-[#1E293B] flex items-center justify-between text-xs text-[#38BDF8] font-title font-bold group-hover:translate-x-1 transition-transform">
                  <span>View Case Study & Code</span>
                  <Eye className="w-4 h-4" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
