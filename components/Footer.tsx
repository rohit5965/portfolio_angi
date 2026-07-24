'use client'

export default function Footer() {
  return (
    <footer className="bg-[#060A17] border-t border-[#1E293B] py-14 text-gray-400 font-sans text-xs">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] p-[1px] shadow-cobalt-subtle">
              <div className="w-full h-full bg-[#060A17] rounded-[11px] flex items-center justify-center font-title text-[#38BDF8] font-bold text-xs">
                AS
              </div>
            </div>
            <div>
              <span className="font-title text-white font-bold tracking-wider uppercase block text-sm">
                ANGI SHAH
              </span>
              <span className="text-[11px] text-gray-400 font-mono">
                SAP ABAP Developer & Full-Stack Engineer
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 font-mono text-xs">
            <a href="#projects" className="hover:text-[#38BDF8] transition-colors font-medium">Projects</a>
            <a href="#architecture" className="hover:text-[#38BDF8] transition-colors font-medium">Architecture</a>
            <a href="#code" className="hover:text-[#38BDF8] transition-colors font-medium">Code Samples</a>
            <a href="#skills" className="hover:text-[#38BDF8] transition-colors font-medium">Skills</a>
            <a href="#experience" className="hover:text-[#38BDF8] transition-colors font-medium">Experience</a>
            <a href="#contact" className="hover:text-[#38BDF8] transition-colors font-medium">Contact</a>
          </div>

          <div className="text-xs text-gray-400 font-mono text-center md:text-right">
            © {new Date().getFullYear()} Angi Shah. All rights reserved.
          </div>

        </div>
      </div>
    </footer>
  )
}
