'use client'

import { Briefcase, GraduationCap, Award, Calendar, MapPin, CheckCircle } from 'lucide-react'
import { RESUME_DATA } from '@/lib/cv-data'

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="py-36 bg-[#060A17] border-t border-[#1E293B] relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#3B82F6]/30 text-[#38BDF8] text-xs font-mono mb-4">
              <Briefcase className="w-4 h-4" />
              <span>CAREER JOURNEY & EDUCATION</span>
            </div>
            <h2 className="font-title text-4xl sm:text-6xl text-white font-bold tracking-tight">
              Professional Timeline
            </h2>
            <p className="text-gray-300 text-base sm:text-lg font-sans mt-3 max-w-2xl font-light leading-relaxed">
              Hands-on enterprise execution at Capgemini & product innovation at Fuzzy Cloud.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2 space-y-10">
            <h3 className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-bold flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>Work Experience</span>
            </h3>

            <div className="space-y-10 relative before:absolute before:inset-0 before:left-4 before:w-[1px] before:bg-[#1E293B]">
              {RESUME_DATA.experience.map((exp, idx) => (
                <div key={idx} className="relative pl-12 group">
                  <div className="absolute left-0 top-1.5 w-8 h-8 rounded-xl bg-[#0F172A] border border-[#3B82F6] flex items-center justify-center text-[#38BDF8] group-hover:scale-110 transition-transform shadow-cobalt-subtle">
                    <Briefcase className="w-4 h-4" />
                  </div>

                  <div className="p-8 rounded-3xl bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/50 transition-all shadow-spacious">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <span className="text-xs font-mono text-[#38BDF8] font-bold">
                          {exp.company}
                        </span>
                        <h4 className="font-title text-2xl text-white font-bold mt-1">
                          {exp.role}
                        </h4>
                      </div>
                      <div className="text-left sm:text-right">
                        <div className="flex items-center gap-2 text-xs text-gray-300 font-mono">
                          <Calendar className="w-4 h-4 text-[#38BDF8]" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono mt-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-3 my-6">
                      {exp.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-3 text-sm text-gray-300 font-sans leading-relaxed">
                          <CheckCircle className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-[#1E293B] flex flex-wrap gap-2">
                      {exp.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-xs px-3 py-1 rounded-md bg-[#060A17] text-gray-300 border border-[#1E293B] font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            
            <div className="space-y-5">
              <h3 className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-bold flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </h3>

              <div className="space-y-5">
                {RESUME_DATA.education.map((edu, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/40 transition-all">
                    <span className="text-xs font-mono text-[#38BDF8] uppercase font-bold">{edu.period}</span>
                    <h4 className="font-title text-lg text-white font-bold mt-1">
                      {edu.degree}
                    </h4>
                    <p className="text-xs text-gray-300 mt-1 font-sans">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <h3 className="text-xs font-mono text-[#38BDF8] uppercase tracking-wider font-bold flex items-center gap-2">
                <Award className="w-4 h-4" />
                <span>Official Certifications</span>
              </h3>

              <div className="space-y-5">
                {RESUME_DATA.certifications.map((cert, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/40 transition-all">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#2563EB]/20 text-[#38BDF8] border border-[#3B82F6]/30 font-bold">
                      {cert.issuer}
                    </span>
                    <h4 className="font-title text-base text-white font-bold mt-3">
                      {cert.title}
                    </h4>
                    {cert.detail && (
                      <p className="text-xs text-gray-300 mt-1.5 font-sans leading-relaxed">
                        {cert.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
