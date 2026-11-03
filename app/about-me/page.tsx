'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowUpRight, FileText } from 'lucide-react'
import { getAssetPath } from '@/utils/assetPath'

const careerHistory = [
  {
    role: 'Product Designer (UX/UI)',
    company: 'Questrade',
    location: 'Hybrid • Toronto',
    period: 'Jun 2024 – Current',
    bullets: [
      'Led end-to-end design of Questrade Pro features, delivering core platform experiences from concept through launch, including global shell, multi-workspace experience, trade flow analytics, and platform notifications.',
      'Designed and validated complex analytical widgets and system interactions, such as symbol selector, notifications system, and workspace/widget management.',
      'Partnered cross-functionally with engineering, content, and visual design to produce high-fidelity handoffs, establish scalable IA and file structures, and advance team design processes and standards.',
    ],
  },
  {
    role: 'Senior Product Designer (UX)',
    company: 'Best Buy Canada LTD.',
    location: 'Remote',
    period: 'Jun 2022 – Feb 2024',
    bullets: [
      'Increased qualified user lead generation and user base, contributing to $500 million growth value for FY24, by working with the Market Seller Growth team to drive adoption and growth of a B2B analytics and knowledge base platform.',
      'Worked across two pillars within the technology team to design and implement new and existing component solutions across the Best Buy Canada website — Facet definitions, mobile search preview, and proof-of-concept navigational tiles.',
    ],
  },
  {
    role: 'Senior Product Designer (UX/UI)',
    company: 'Rangle.io',
    location: 'Toronto',
    period: 'Oct 2021 – Jan 2022',
    bullets: [
      'Explored methodologies to increase user conversion rates through growth design with client (SurveyMonkey).',
      'Created new marketplace designs utilizing design system assets and growth exploration components.',
      'Facilitated design workshops in collaboration with design leads and cross-functional peers.',
    ],
  },
  {
    role: 'Product Designer (UX/UI)',
    company: 'StashUp — Zongo Technologies',
    location: 'Remote',
    period: 'Feb 2021 – Mar 2022',
    bullets: [
      'Designed sketches and wireframes for a mobile fintech budgeting application focusing on core product experience.',
      'Collaborated with distributed engineering teams using Agile methodologies to deliver the MVP.',
    ],
  },
]

const uxMethods = [
  'Systems Architecture',
  'Sketches & Ideation',
  'Personas & Mental Models',
  'Wireframing',
  'Lo-fi / Hi-fi Prototyping',
  'User Flows & IA',
  'User Research (UXR)',
  'Usability Testing',
  'A/B Testing',
  'Data Analysis',
]

const softwareTools = [
  'Figma',
  'Miro',
  'Adobe CC',
  'Sketch',
  'Zeplin',
  'Dovetail.ai',
  'UserZoom',
]

export default function AboutMe() {
  const [showPdfPreview, setShowPdfPreview] = useState(false)

  return (
    <main className="min-h-screen bg-[#090B0D] text-[#ECECEC] pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-24">
        {/* Clean Editorial Header */}
        <section className="border-b border-white/10 pb-10 space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gray-400">
            About &amp; Curriculum Vitae
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl font-bold tracking-tight text-white"
          >
            Andrew Cen
          </motion.h1>
        </section>

        {/* Bio + Portrait Spread */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-b border-white/10 pb-24">
          {/* Portrait Column (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="w-full h-[500px] overflow-hidden border border-white/10 bg-[#111518]">
              <img
                src={getAssetPath('/profile-picture.png')}
                alt="Andrew Cen"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="space-y-2 font-mono text-xs text-gray-400">
              <div className="flex items-center justify-between py-1.5 border-b border-white/10">
                <span>Location</span>
                <span className="text-white">Toronto, ON</span>
              </div>
              <a
                href="mailto:Jin.Lan.Cen@gmail.com"
                className="flex items-center justify-between py-1.5 border-b border-white/10 hover:text-white transition-colors"
              >
                <span>Email</span>
                <span className="text-white inline-flex items-center gap-1">
                  Jin.Lan.Cen@gmail.com <ArrowUpRight className="w-3 h-3" />
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/anjlcen"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-1.5 border-b border-white/10 hover:text-white transition-colors"
              >
                <span>LinkedIn</span>
                <span className="text-white inline-flex items-center gap-1">
                  /in/anjlcen <ArrowUpRight className="w-3 h-3" />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Bio Narrative (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-5 text-base sm:text-lg text-gray-300 font-light leading-relaxed">
              <p>
                I’m a product designer based in the Toronto area. I focus on UX/UI and spend most of my time thinking about how systems work, how people use them under real constraints, and how to make complex things—including in-house AI products and financial workspaces—feel approachable.
              </p>
              <p>
                Outside of work, I love to cook. I tend to apply design thinking to just about everything I do—recipes, tools, workflows—constantly tweaking and iterating until things make sense. That mindset carries into most areas of my life.
              </p>
              <p>
                I have a lot of hobbies and would probably be considered a serial hobbyist. I’m into cars, photography, and I’m just starting to get into trading card games and vibe coding. I really enjoy the spirit of creating and maker culture in general. Lately, I’ve been interested in getting into 3D printing and designing some slightly whacky products, mostly because I like the process of turning ideas into real things.
              </p>
              <p className="text-white font-normal">
                At the end of the day, I enjoy building things with intention—whether that’s a production product, a design system, or a side project that teaches me something new.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs">
              <a
                href={getAssetPath('/resume.pdf')}
                download
                className="px-5 py-3 bg-white text-black font-medium uppercase tracking-wider hover:bg-[#D4FF00] transition-colors inline-flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={() => setShowPdfPreview(!showPdfPreview)}
                className="px-5 py-3 border border-white/15 hover:border-white/40 text-gray-300 hover:text-white uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{showPdfPreview ? 'Hide PDF' : 'Preview Resume'}</span>
              </button>
            </div>

            {showPdfPreview && (
              <div className="border border-white/15 bg-black p-1">
                <iframe
                  src={getAssetPath('/resume.pdf')}
                  title="Andrew Cen Resume PDF"
                  className="w-full h-[620px]"
                />
              </div>
            )}
          </motion.div>
        </section>

        {/* Experience Section */}
        <section className="border-b border-white/10 pb-24 space-y-12">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400">
            Experience
          </h2>

          <div className="divide-y divide-white/10">
            {careerHistory.map((item, idx) => (
              <div key={idx} className="py-10 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 space-y-1">
                  <div className="text-lg font-medium text-white">{item.company}</div>
                  <div className="text-sm text-gray-400">{item.role}</div>
                  <div className="font-mono text-xs text-gray-500 pt-1">
                    {item.period} &bull; {item.location}
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  {item.bullets.map((bullet, i) => (
                    <p key={i} className="text-sm sm:text-base text-gray-300 font-light leading-relaxed">
                      &mdash; {bullet}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Capabilities */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-8">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400">
              Education &amp; Recognition
            </h2>

            <div className="space-y-6">
              <div>
                <div className="text-base font-medium text-white">
                  Master of Systems Design Engineering (MASc)
                </div>
                <div className="text-sm text-gray-400 mt-0.5">
                  University of Waterloo
                </div>
              </div>

              <div>
                <div className="text-base font-medium text-white">
                  Bachelor of Arts — Speech Communication (BA)
                </div>
                <div className="text-sm text-gray-400 mt-0.5">
                  University of Waterloo
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                  Hackathons
                </div>
                <p className="text-sm text-gray-300">
                  AI for Good 2019 (1st Place) &bull; HackHarvard 2019 &bull; Hack the Six 2019 &bull; Hack the Valley 2019
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-gray-400">
              Methods &amp; Toolkit
            </h2>

            <div className="space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-3">
                  UXD / UXR Methods
                </div>
                <div className="flex flex-wrap gap-2">
                  {uxMethods.map((method) => (
                    <span
                      key={method}
                      className="px-3 py-1.5 border border-white/10 text-xs text-gray-300"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-3">
                  Tools
                </div>
                <div className="flex flex-wrap gap-2">
                  {softwareTools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 border border-white/10 text-xs text-gray-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
