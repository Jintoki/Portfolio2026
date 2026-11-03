'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getAssetPath } from '@/utils/assetPath'

export default function Footer() {
  return (
    <footer className="bg-[#090B0D] border-t border-white/[0.08] text-[#ECECEC] py-16">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-gray-500">
              Andrew Cen &mdash; Toronto, ON
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Building complex systems with intention.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-gray-400">
            <a
              href="mailto:Jin.Lan.Cen@gmail.com"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Email</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/anjlcen"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={getAssetPath('/resume.pdf')}
              download
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Resume PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={getAssetPath('/PROJECT_CONTEXT.txt')}
              download="PROJECT_CONTEXT.txt"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Context Snapshot (.txt)</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-gray-600">
          <span>&copy; {new Date().getFullYear()} Andrew Cen</span>
          <span>MASc Systems Design Engineering &bull; University of Waterloo</span>
        </div>
      </div>
    </footer>
  )
}
