'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Download } from 'lucide-react'
import { getAssetPath } from '@/utils/assetPath'

const selectedWorks = [
  {
    num: '01',
    id: 'in-house-ai-products',
    href: '/past-work/in-house-ai-products/',
    title: 'Enterprise AI Workspace & Decision Support',
    context: 'Major Financial Institution (De-Identified)',
    year: '2025 – Present',
    summary:
      'Designing in-house AI workflows for regulated enterprise operations. Focused on source grounding, human-in-the-loop verification gates, and turning probabilistic model outputs into clear, auditable decisions.',
    tags: ['In-House AI', 'Human-in-the-Loop', 'Enterprise Systems'],
  },
  {
    num: '02',
    id: 'ecommerce-redesign',
    href: '/past-work/ecommerce-redesign/',
    title: 'E-Brokerage Platform Redesign',
    context: 'Questrade Pro',
    year: '2024 – 2025',
    summary:
      'Reimagining professional desktop and web trading through a multi-layer snapping workspace, infinite canvas, high-frequency Time & Sales analytics, and a modular Figma master-component architecture.',
    tags: ['Trading Platform', 'Complex Systems', 'Design Architecture'],
  },
  {
    num: '03',
    id: 'best-buy-b2b-growth',
    href: '/past-work/best-buy-b2b-growth/',
    title: 'B2B Seller Analytics & Marketplace Growth',
    context: 'Best Buy Canada',
    year: '2022 – 2024',
    summary:
      'Scaled adoption of a B2B seller analytics and knowledge base platform—contributing to $500M in FY24 growth value alongside core consumer search preview and facet navigation systems.',
    tags: ['B2B Analytics', 'Search & Navigation', 'Growth UX'],
  },
]

const experienceList = [
  {
    period: '2024 — Present',
    role: 'Product Designer — AI & Complex Systems',
    company: 'Enterprise Financial Platforms',
    location: 'Toronto',
  },
  {
    period: '2022 — 2024',
    role: 'Senior Product Designer (UX)',
    company: 'Best Buy Canada',
    location: 'Remote',
  },
  {
    period: '2021 — 2022',
    role: 'Senior Product Designer (UX/UI)',
    company: 'Rangle.io (SurveyMonkey)',
    location: 'Toronto',
  },
  {
    period: '2021 — 2022',
    role: 'Product Designer (UX/UI)',
    company: 'StashUp — Zongo Technologies',
    location: 'Remote',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090B0D] text-[#ECECEC] pt-24 pb-20 font-sans">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* ================= HERO / EDITORIAL MASTHEAD ================= */}
        <section className="pt-12 pb-24 border-b border-white/10 space-y-12">
          <div className="space-y-6 max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-gray-400"
            >
              Product Designer &bull; Systems &amp; In-House AI &bull; Toronto
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]"
            >
              Making complex systems and{' '}
              <span className="text-[#D4FF00]">in-house AI</span> feel approachable.
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4 items-start"
          >
            <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-gray-300 font-light leading-relaxed">
              <p>
                I’m Andrew Cen, a Toronto-based product designer with a Master’s in{' '}
                <span className="text-white font-normal">Systems Design Engineering</span> from the University of Waterloo. I focus on how complex systems behave under real constraints—and how to design clear, trustworthy interfaces for high-density workflows and non-deterministic AI products.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3 pt-1">
              <Link
                href="/past-work"
                className="px-5 py-3 bg-white text-black text-xs font-mono uppercase tracking-wider font-medium hover:bg-[#D4FF00] transition-colors inline-flex items-center gap-2"
              >
                <span>Selected Work</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={getAssetPath('/resume.pdf')}
                download
                className="px-5 py-3 border border-white/15 hover:border-white/40 text-xs font-mono uppercase tracking-wider text-gray-300 hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>
        </section>

        {/* ================= SELECTED WORK ================= */}
        <section className="py-24 border-b border-white/10 space-y-10">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400">
              Selected Work
            </h2>
            <Link
              href="/past-work"
              className="text-xs font-mono text-gray-500 hover:text-white transition-colors"
            >
              All Case Studies &rarr;
            </Link>
          </div>

          <div className="divide-y divide-white/10">
            {selectedWorks.map((work) => (
              <Link
                key={work.id}
                href={work.href}
                className="group block py-10 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                  {/* Number & Year */}
                  <div className="lg:col-span-3 flex items-baseline gap-3 font-mono text-xs text-gray-500">
                    <span className="text-white font-medium">{work.num}</span>
                    <span>&mdash;</span>
                    <span>{work.year}</span>
                  </div>

                  {/* Title & Summary */}
                  <div className="lg:col-span-6 space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white group-hover:text-[#D4FF00] transition-colors">
                        {work.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed">
                      {work.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {work.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono text-gray-500"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Context & Arrow */}
                  <div className="lg:col-span-3 flex lg:justify-end items-center gap-2 font-mono text-xs text-gray-400">
                    <span>{work.context}</span>
                    <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-[#D4FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ================= DESIGN FOCUS ================= */}
        <section className="py-24 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400">
              Approach
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div className="space-y-2">
              <h3 className="text-base font-medium text-white">
                Designing for AI &amp; Non-Deterministic Flows
              </h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                In regulated workflows, AI cannot be a black box. I design transparent reasoning checkpoints, source grounding, and human-in-the-loop controls so operators stay in command.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-medium text-white">
                Constraint-Aware Systems Architecture
              </h3>
              <p className="text-sm text-gray-400 font-light leading-relaxed">
                From multi-layer trading canvases to scalable Figma component libraries, I partner closely with engineering to turn hard technical boundaries into predictable interaction models.
              </p>
            </div>
          </div>
        </section>

        {/* ================= EXPERIENCE SUMMARY ================= */}
        <section className="py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400">
              Experience
            </h2>
            <Link
              href="/about-me"
              className="inline-block text-xs font-mono text-gray-500 hover:text-white transition-colors pt-1"
            >
              Full Bio &amp; CV &rarr;
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/10">
            {experienceList.map((exp, idx) => (
              <div
                key={idx}
                className="py-4 first:pt-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div>
                  <span className="text-sm font-medium text-white">{exp.role}</span>
                  <span className="text-sm text-gray-500"> &bull; {exp.company}</span>
                </div>
                <div className="font-mono text-xs text-gray-500">
                  {exp.period}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
