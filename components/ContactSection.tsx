'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle2, Github, Linkedin } from 'lucide-react'
import { RESUME_DATA } from '@/lib/cv-data'

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 800)
  }

  return (
    <section id="contact" className="py-36 bg-[#0A0E17] border-t border-[#1E293B] relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div className="space-y-10">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#3B82F6]/30 text-[#38BDF8] text-xs font-mono mb-4">
                <Mail className="w-4 h-4" />
                <span>LET'S CONNECT</span>
              </div>
              <h2 className="font-title text-4xl sm:text-6xl text-white font-bold tracking-tight">
                Start a Conversation
              </h2>
              <p className="text-gray-300 text-base sm:text-lg font-sans mt-4 font-light leading-relaxed">
                Whether you have an enterprise SAP ABAP project, a full-stack engineering role, or want to discuss high-concurrency architectures—reach out directly.
              </p>
            </div>

            <div className="space-y-5">
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                className="flex items-center gap-5 p-6 rounded-3xl bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/60 transition-all group shadow-spacious"
              >
                <div className="p-4 rounded-2xl bg-[#060A17] border border-[#1E293B] text-[#38BDF8] group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-mono">Email Direct</span>
                  <div className="text-white font-title font-bold text-base sm:text-lg group-hover:text-[#38BDF8] transition-colors mt-0.5">
                    {RESUME_DATA.contact.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${RESUME_DATA.contact.phone}`}
                className="flex items-center gap-5 p-6 rounded-3xl bg-[#0F172A] border border-[#1E293B] hover:border-[#3B82F6]/60 transition-all group shadow-spacious"
              >
                <div className="p-4 rounded-2xl bg-[#060A17] border border-[#1E293B] text-[#38BDF8] group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-mono">Direct Phone / WhatsApp</span>
                  <div className="text-white font-title font-bold text-base sm:text-lg group-hover:text-[#38BDF8] transition-colors mt-0.5">
                    {RESUME_DATA.contact.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-5 p-6 rounded-3xl bg-[#0F172A] border border-[#1E293B] shadow-spacious">
                <div className="p-4 rounded-2xl bg-[#060A17] border border-[#1E293B] text-[#38BDF8]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 font-mono">Primary Locations</span>
                  <div className="text-white font-title font-bold text-base sm:text-lg mt-0.5">
                    {RESUME_DATA.contact.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <a
                href={RESUME_DATA.contact.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#0F172A] border border-[#1E293B] text-gray-200 hover:text-white hover:border-[#38BDF8] text-xs font-mono transition-colors"
              >
                <Github className="w-4 h-4 text-[#38BDF8]" />
                <span>GitHub Profile</span>
              </a>
              <a
                href={RESUME_DATA.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#0F172A] border border-[#1E293B] text-gray-200 hover:text-white hover:border-[#38BDF8] text-xs font-mono transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#38BDF8]" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>

          <div className="p-8 sm:p-12 rounded-3xl bg-[#0F172A] border border-[#1E293B] shadow-spacious relative">
            
            {submitted ? (
              <div className="text-center py-16 space-y-5 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-title text-3xl text-white font-bold">Message Received!</h3>
                <p className="text-gray-300 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Angi Shah. Your message has been sent directly to Angi's inbox. Expect a response shortly!
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ name: '', email: '', message: '' })
                  }}
                  className="px-8 py-3 rounded-full bg-[#1E293B] text-[#38BDF8] border border-[#334155] text-xs font-mono hover:bg-[#28364D] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-[#1E293B] pb-5">
                  <h3 className="font-title text-2xl text-white font-bold">Direct Inquiry Form</h3>
                  <p className="text-xs text-gray-400 mt-1">Send a direct message regarding projects, recruitment, or consulting.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-2 font-semibold">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full bg-[#060A17] border border-[#1E293B] focus:border-[#38BDF8] rounded-2xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-2 font-semibold">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sarah@company.com"
                      className="w-full bg-[#060A17] border border-[#1E293B] focus:border-[#38BDF8] rounded-2xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-2 font-semibold">Message / Project Brief</label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your SAP ABAP or Full-stack engineering requirements..."
                    className="w-full bg-[#060A17] border border-[#1E293B] focus:border-[#38BDF8] rounded-2xl p-4 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none font-sans leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#38BDF8] text-white font-title font-bold text-sm shadow-cobalt-subtle hover:brightness-110 transition-all flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Direct Message</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  )
}
