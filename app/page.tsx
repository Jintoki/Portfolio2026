'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Download } from 'lucide-react'
import { getAssetPath } from '@/utils/assetPath'
import { isPublished } from '@/utils/caseStudies'

const selectedWorks = [
  {
    num: '01',
    id: 'in-house-ai-products',
    href: '/past-work/in-house-ai-products/',
    title: 'Enterprise AI Workspace & Decision Support',
    context: 'Major Financial Institution (De-Identified)',
    year: '2026 – Present',
    summary:
      'Designing in-house AI workflows for regulated enterprise operations. Focused on source grounding, human-in-the-loop verification gates, and turning probabilistic model outputs into clear, auditable decisions.',
    tags: ['In-House AI', 'Human-in-the-Loop', 'Enterprise Systems'],
    banner: '/backend-gui-dashboard.png',
  },
  {
    num: '02',
    id: 'ecommerce-redesign',
    href: '/past-work/ecommerce-redesign/',
    title: 'E-Brokerage Platform Redesign',
    context: 'Questrade Pro',
    year: '2024 – 2026',
    summary:
      'Reimagining professional desktop and web trading through a multi-layer snapping workspace, infinite canvas, high-frequency Time & Sales analytics, and a modular Figma master-component architecture.',
    tags: ['Trading Platform', 'Complex Systems', 'Design Architecture'],
    banner: '/qpro-banner.png',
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
    period: '2026 — Present',
    role: 'Senior Product Designer (UX)',
    company: 'RBC Capital Markets',
    location: 'Toronto',
  },
  {
    period: '2024 — 2026',
    role: 'Product Designer (UX/UI)',
    company: 'Questrade',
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
    <main className="min-h-screen bg-canvas text-[#ECECEC] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* ================= HERO / EDITORIAL MASTHEAD ================= */}
        <section className="pt-10 sm:pt-12 pb-14 sm:pb-24 border-b border-white/10 space-y-12">
          <div className="space-y-6 max-w-4xl">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
              <span className="whitespace-nowrap">Product Designer</span> &bull;{' '}
              <span className="whitespace-nowrap">Systems &amp; In-House AI</span> &bull;{' '}
              <span className="whitespace-nowrap">Toronto</span>
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
              Making complex systems and{' '}
              <span className="text-accent whitespace-nowrap">in-house AI</span> feel approachable.
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4 items-start">
            <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-gray-300 font-light leading-relaxed">
              <p>
                I’m Andrew Cen, a Toronto-based product designer building{' '}
                <span className="text-white font-normal">in-house AI tools</span> for investment banking and private equity teams, after several years designing high-density trading and analytics platforms. I focus on how complex systems behave under real constraints—and how to design clear, trustworthy interfaces for them.
              </p>
            </div>

            <div className="relative lg:col-span-5 flex flex-wrap lg:justify-end gap-3 pt-1">
              <div aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-20 w-64 rounded-full bg-accent/25 blur-2xl" />
              <Link
                href="/past-work"
                className="btn-glass-primary"
              >
                <span>Selected work</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={getAssetPath('/resume.pdf')}
                download
                className="btn-glass-secondary"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </section>

        {/* ================= SELECTED WORK ================= */}
        <section className="py-14 sm:py-24 border-b border-white/10 space-y-10">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xs uppercase tracking-[0.2em] text-gray-400">
              Selected Work
            </h2>
            <Link
              href="/past-work"
              className="text-xs text-gray-500 hover:text-white transition-colors"
            >
              All Case Studies &rarr;
            </Link>
          </div>

          <div className="divide-y divide-white/10">
            {selectedWorks.filter((w) => isPublished(w.id)).map((work, i) => (
              <Link
                key={work.id}
                href={work.href}
                className="group block py-8 sm:py-10 transition-colors"
              >
                {/* Banner: phones only (desktop keeps the compact editorial row) */}
                <div className="lg:hidden mb-6 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-surface">
                  <img
                    src={getAssetPath(work.banner)}
                    alt={work.title}
                    className="h-full w-full object-cover object-left-top"
                    loading="lazy"
                  />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                  {/* Number & Year */}
                  <div className="lg:col-span-3 flex items-baseline gap-3 text-xs text-gray-500">
                    <span className="text-white font-medium">{String(i + 1).padStart(2, '0')}</span>
                    <span>&mdash;</span>
                    <span>{work.year}</span>
                  </div>

                  {/* Title & Summary */}
                  <div className="lg:col-span-6 space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white group-hover:text-accent transition-colors">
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
                          className="text-[11px] text-gray-500"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Context & Arrow */}
                  <div className="lg:col-span-3 flex lg:justify-end items-center gap-2 text-xs text-gray-400">
                    <span>{work.context}</span>
                    <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ================= DESIGN FOCUS ================= */}
        <section className="py-14 sm:py-24 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-xs uppercase tracking-[0.2em] text-gray-400">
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
        <section className="py-14 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="text-xs uppercase tracking-[0.2em] text-gray-400">
              Experience
            </h2>
            <Link
              href="/about-me"
              className="inline-block text-xs text-gray-500 hover:text-white transition-colors pt-1"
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
                <div className="text-xs text-gray-500">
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
