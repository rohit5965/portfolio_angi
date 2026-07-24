'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import RecruiterBanner from '@/components/RecruiterBanner'
import Hero from '@/components/Hero'
import FeaturedProjects from '@/components/FeaturedProjects'
import ArchitectureViewer from '@/components/ArchitectureViewer'
import CodeSnippetViewer from '@/components/CodeSnippetViewer'
import SkillsMatrix from '@/components/SkillsMatrix'
import ExperienceTimeline from '@/components/ExperienceTimeline'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  const [recruiterMode, setRecruiterMode] = useState(false)

  return (
    <main className="min-h-screen bg-[#080B11] text-white relative font-sans">
      {/* Header Navigation */}
      <Navbar
        recruiterMode={recruiterMode}
        setRecruiterMode={setRecruiterMode}
      />

      {/* Recruiter Mode Banner Drawer */}
      <RecruiterBanner
        active={recruiterMode}
        onClose={() => setRecruiterMode(false)}
      />

      {/* Hero Section */}
      <Hero
        onToggleRecruiter={() => setRecruiterMode(prev => !prev)}
      />

      {/* Featured Projects Showcase */}
      <FeaturedProjects />

      {/* Interactive System Architecture Canvas */}
      <ArchitectureViewer />

      {/* Production Code Showcase */}
      <CodeSnippetViewer />

      {/* Technical Capabilities Matrix */}
      <SkillsMatrix />

      {/* Experience & Career Timeline */}
      <ExperienceTimeline />

      {/* Direct Contact Hub */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  )
}
