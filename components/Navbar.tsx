'use client'

import { useState, useEffect } from 'react'
import { Briefcase, Menu, X, ArrowUpRight, Code2 } from 'lucide-react'

interface NavbarProps {
  recruiterMode: boolean
  setRecruiterMode: (val: boolean | ((prev: boolean) => boolean)) => void
}

export default function Navbar({ recruiterMode, setRecruiterMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060A17]/90 backdrop-blur-md border-b border-[#1E293B] py-4 shadow-spacious'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Logo / Name */}
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#2563EB] via-[#38BDF8] to-white p-[1px] shadow-cobalt-subtle group-hover:shadow-cobalt-glow transition-all">
              <div className="w-full h-full bg-[#060A17] rounded-[11px] flex items-center justify-center font-title text-[#38BDF8] font-bold text-sm tracking-wider">
                AS
              </div>
            </div>
            <div>
              <span className="font-title text-xl tracking-wide text-white group-hover:text-[#38BDF8] transition-colors font-bold block leading-tight">
                ANGI SHAH
              </span>
              <span className="text-[11px] text-[#94A3B8] tracking-widest uppercase font-mono">
                SAP ABAP & Full-Stack Engineer
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-10 text-sm font-sans tracking-wide">
            <a href="#projects" className="text-gray-300 hover:text-[#38BDF8] transition-colors font-medium">
              Projects
            </a>
            <a href="#architecture" className="text-gray-300 hover:text-[#38BDF8] transition-colors font-medium">
              Architecture
            </a>
            <a href="#code" className="text-gray-300 hover:text-[#38BDF8] transition-colors font-medium">
              Code Samples
            </a>
            <a href="#skills" className="text-gray-300 hover:text-[#38BDF8] transition-colors font-medium">
              Skills
            </a>
            <a href="#experience" className="text-gray-300 hover:text-[#38BDF8] transition-colors font-medium">
              Experience
            </a>
            <a href="#contact" className="text-gray-300 hover:text-[#38BDF8] transition-colors font-medium">
              Contact
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={() => setRecruiterMode(prev => !prev)}
              className={`flex items-center gap-2.5 px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all border ${
                recruiterMode
                  ? 'bg-[#2563EB]/20 text-[#38BDF8] border-[#3B82F6] shadow-cobalt-subtle'
                  : 'bg-[#0F172A] text-gray-200 border-[#1E293B] hover:border-[#38BDF8]/60 hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4 text-[#38BDF8]" />
              <span>For Recruiters</span>
              <span
                className={`w-2 h-2 rounded-full ${
                  recruiterMode ? 'bg-[#38BDF8] animate-pulse' : 'bg-gray-600'
                }`}
              />
            </button>
          </div>

          {/* Mobile Menu */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => setRecruiterMode(prev => !prev)}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/40"
            >
              Recruiter View
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-[#0F172A] text-gray-300 hover:text-white border border-[#1E293B]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#060A17]/98 border-b border-[#1E293B] px-6 pt-4 pb-6 space-y-4">
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-200 hover:text-[#38BDF8] py-2 border-b border-[#1E293B] font-medium text-sm"
          >
            Projects
          </a>
          <a
            href="#architecture"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-200 hover:text-[#38BDF8] py-2 border-b border-[#1E293B] font-medium text-sm"
          >
            Architecture
          </a>
          <a
            href="#code"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-200 hover:text-[#38BDF8] py-2 border-b border-[#1E293B] font-medium text-sm"
          >
            Code Samples
          </a>
          <a
            href="#skills"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-200 hover:text-[#38BDF8] py-2 border-b border-[#1E293B] font-medium text-sm"
          >
            Skills
          </a>
          <a
            href="#experience"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-200 hover:text-[#38BDF8] py-2 border-b border-[#1E293B] font-medium text-sm"
          >
            Experience
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-gray-200 hover:text-[#38BDF8] py-2 font-medium text-sm"
          >
            Contact
          </a>
        </div>
      )}
    </header>
  )
}
