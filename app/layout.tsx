import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Angi Shah | SAP ABAP & Full-Stack Software Engineer',
  description: 'Results-driven SAP ABAP Developer & Full-Stack Software Engineer delivering enterprise ERP transformations (OO-ABAP, SAP HANA, BAPIs) and high-concurrency SaaS apps (Rust, Next.js, Gemini AI).',
  keywords: [
    'Angi Shah',
    'SAP ABAP Developer',
    'OO-ABAP',
    'SAP HANA',
    'Full-Stack Developer',
    'Rust',
    'Next.js',
    'Capgemini',
    'Gemini AI',
    'Surat',
    'Mumbai'
  ],
  authors: [{ name: 'Angi Shah' }],
  openGraph: {
    title: 'Angi Shah | SAP ABAP & Full-Stack Software Engineer',
    description: 'Enterprise SAP ABAP Solutions & High-Performance Full-Stack AI Web Systems.',
    type: 'website',
    url: 'https://angishah.dev',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#0B0B0B] text-white selection:bg-[#C9A96E] selection:text-[#0B0B0B]">
        {children}
      </body>
    </html>
  )
}
