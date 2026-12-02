'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { getAssetPath } from '@/utils/assetPath'
import { isPublished } from '@/utils/caseStudies'

const workItems = [
  {
    num: '01',
    id: 'in-house-ai-products',
    title: 'Enterprise AI Workspace & Decision Support',
    company: 'Major Financial Institution (De-Identified)',
    year: '2026 – Present',
    status: 'White-Labeled Case Study',
    description:
      'Designing an internal AI-assisted product for regulated enterprise workflows. Built with removed-label mockups to showcase human-in-the-loop verification, source grounding, and decision support without exposing proprietary identifiers.',
    tags: ['In-House AI', 'Human-in-the-Loop', 'Enterprise Systems', 'White-Labeled'],
    banner: '/backend-gui-dashboard.png',
  },
  {
    num: '02',
    id: 'ecommerce-redesign',
    title: 'E-Brokerage Platform Redesign',
    company: 'Questrade Pro',
    year: '2024 – 2026',
    status: 'Shipped / Open Beta',
    description:
      'A next-generation trading platform reimagining professional multi-workspace trading, high-frequency Time & Sales analytics, and federated Figma component architecture.',
    tags: ['Product Design', 'Trading Platform', 'Design Systems', 'Multi-Workspace'],
    banner: '/qpro-banner.png',
  },
  {
    num: '03',
    id: 'best-buy-b2b-growth',
    title: 'B2B Analytics & Seller Growth Platform',
    company: 'Best Buy Canada',
    year: '2022 – 2024',
    status: 'Shipped • $500M FY24 Growth Value',
    description:
      'Drove qualified seller lead generation and adoption of a B2B analytics and knowledge base platform—contributing to $500M in FY24 growth value alongside site-wide search & facet systems.',
    tags: ['B2B Analytics', 'Marketplace Growth', 'Search & Facets'],
    banner: '/ui-library-contributions.png',
  },
]

export default function PastWork() {
  return (
    <main className="min-h-screen bg-canvas text-[#ECECEC] pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-16">
        {/* Clean Editorial Header */}
        <section className="border-b border-white/10 pb-10 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
            Selected Work
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl font-bold tracking-tight text-white"
          >
            Case Studies
          </motion.h1>
        </section>

        {/* Clean Editorial List */}
        <div className="divide-y divide-white/10">
          {workItems.filter((item) => isPublished(item.id)).map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="py-12"
            >
              <Link href={`/past-work/${item.id}/`} className="group block">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Metadata (3 cols) */}
                  <div className="lg:col-span-3 space-y-1.5 text-xs">
                    <div className="text-gray-400">
                      <span className="text-white font-medium">{String(index + 1).padStart(2, '0')}</span> &mdash; {item.year}
                    </div>
                    <div className="text-gray-300 text-sm">{item.company}</div>
                    <div className="text-[11px] text-gray-500 pt-1">{item.status}</div>
                  </div>

                  {/* Center Narrative (5 cols) */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white group-hover:text-accent transition-colors leading-snug">
                        {item.title}
                      </h2>
                      <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-1" />
                    </div>

                    <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-3 pt-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] text-gray-500"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Visual Preview (4 cols) */}
                  <div className="lg:col-span-4">
                    <div className="border border-white/10 bg-surface aspect-[16/10] overflow-hidden relative group-hover:border-white/30 transition-all">
                      <img
                        src={getAssetPath(item.banner)}
                        alt={item.title}
                        className="w-full h-full object-cover object-left-top opacity-80 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
