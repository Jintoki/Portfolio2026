'use client'

import React, { useState } from 'react'
import { EyeOff, Check, Sparkles, Sliders, ShieldAlert, FileText } from 'lucide-react'

export default function WhiteLabelAiMockup() {
  const [activeView, setActiveView] = useState<'workspace' | 'review' | 'context'>('workspace')

  return (
    <div className="border border-white/10 bg-[#0D1014] rounded-sm overflow-hidden">
      {/* Top Sanitized Chrome Bar */}
      <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 bg-[#090B0D]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/[0.04] border border-white/10 text-[11px] font-mono text-gray-300">
            <EyeOff className="w-3 h-3 text-[#D4FF00]" />
            DE-IDENTIFIED MOCKUP
          </span>
          <span className="text-xs text-gray-500 font-mono">
            All institutional identifiers &amp; proprietary labels removed
          </span>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 bg-white/[0.03] p-1 border border-white/10 text-xs font-mono">
          <button
            onClick={() => setActiveView('workspace')}
            className={`px-3 py-1 transition-colors ${
              activeView === 'workspace'
                ? 'bg-white text-black font-medium'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            01. AI Workspace
          </button>
          <button
            onClick={() => setActiveView('review')}
            className={`px-3 py-1 transition-colors ${
              activeView === 'review'
                ? 'bg-white text-black font-medium'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            02. Verification Gate
          </button>
          <button
            onClick={() => setActiveView('context')}
            className={`px-3 py-1 transition-colors ${
              activeView === 'context'
                ? 'bg-white text-black font-medium'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            03. Source Grounding
          </button>
        </div>
      </div>

      {/* Main White-Labeled Canvas */}
      <div className="p-6 sm:p-10">
        {activeView === 'workspace' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Sidebar — Scrubbed Navigation & Context */}
            <div className="lg:col-span-3 border border-white/10 bg-[#090B0D] p-4 space-y-5">
              <div className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500">
                  MODULE // [REDACTED]
                </div>
                <div className="text-sm font-medium text-white">
                  Internal AI Assistant
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500">
                  Active Context
                </div>
                <div className="p-2.5 bg-white/[0.03] border border-white/10 flex items-center justify-between">
                  <span className="text-gray-300 font-mono text-[11px]">RECORD_ID_8841</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
                <div className="p-2.5 bg-white/[0.03] border border-white/10 flex items-center justify-between">
                  <span className="text-gray-300 font-mono text-[11px]">POLICY_DOC_V4</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500">
                  System Constraints
                </div>
                <div className="text-[11px] text-gray-400 leading-relaxed">
                  Read-only synthesis active. Any state changes require operator confirmation.
                </div>
              </div>
            </div>

            {/* Center — Sanitized AI Interaction Surface */}
            <div className="lg:col-span-9 border border-white/10 bg-[#090B0D] p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-[#D4FF00]" />
                    <span className="text-sm font-medium text-white">
                      Synthesized Case Brief &amp; Recommended Action
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 bg-white/[0.05] text-gray-300">
                    CONFIDENCE: HIGH (4 SOURCES)
                  </span>
                </div>

                {/* Abstracted Content Blocks */}
                <div className="space-y-4">
                  <div className="p-4 bg-white/[0.02] border border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                      <span>SUMMARY OUTPUT</span>
                      <span>[SOURCE REF: SEC-4.2]</span>
                    </div>
                    <p className="text-sm text-gray-200 leading-relaxed">
                      Based on the ingested account parameters and internal compliance guidelines, 3 discrepancies were identified across the submitted documentation. Recommended resolution path has been staged below for operator review.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-white/[0.02] border border-white/10 space-y-1.5">
                      <div className="text-[10px] font-mono text-gray-500 uppercase">
                        EXTRACTED ENTITY A [REDACTED]
                      </div>
                      <div className="text-sm font-medium text-white">
                        Verified against primary ledger
                      </div>
                      <div className="h-1.5 w-2/3 bg-white/10 mt-2" />
                    </div>

                    <div className="p-4 bg-white/[0.02] border border-white/10 space-y-1.5">
                      <div className="text-[10px] font-mono text-gray-500 uppercase">
                        EXTRACTED ENTITY B [REDACTED]
                      </div>
                      <div className="text-sm font-medium text-amber-300">
                        Requires manual field confirmation
                      </div>
                      <div className="h-1.5 w-1/2 bg-amber-400/30 mt-2" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Prompt / Control Bar */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="px-3.5 py-2 bg-white/[0.03] border border-white/10 text-xs text-gray-400 flex-1 font-mono">
                  Ask follow-up or refine parameters within approved scope...
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveView('review')}
                    className="px-4 py-2 bg-white text-black text-xs font-mono font-medium hover:bg-[#D4FF00] transition-colors"
                  >
                    Inspect Staged Action &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'review' && (
          <div className="border border-white/10 bg-[#090B0D] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                  HUMAN-IN-THE-LOOP SAFEGUARD
                </div>
                <h4 className="text-lg font-medium text-white">
                  Staged Field Updates &mdash; Operator Sign-Off Required
                </h4>
              </div>
              <span className="text-xs font-mono text-gray-400">
                02 OF 02 FIELDS FLAGGED FOR REVIEW
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-mono">
              <div className="p-4 border border-white/10 bg-white/[0.01] space-y-2">
                <div className="text-gray-500">CURRENT RECORD VALUE [REDACTED]</div>
                <div className="text-sm text-gray-300 font-sans">
                  Status: Pending Manual Triage &bull; Tier 2 Queue
                </div>
              </div>
              <div className="p-4 border border-[#D4FF00]/40 bg-[#D4FF00]/[0.03] space-y-2">
                <div className="text-[#D4FF00]">AI PROPOSED UPDATE</div>
                <div className="text-sm text-white font-sans">
                  Status: Validated &bull; Route to Automated Settlement
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setActiveView('workspace')}
                className="px-4 py-2 border border-white/15 text-xs font-mono text-gray-300 hover:text-white"
              >
                Edit Manually
              </button>
              <button
                onClick={() => setActiveView('context')}
                className="px-5 py-2 bg-[#D4FF00] text-black text-xs font-mono font-semibold hover:bg-white transition-colors inline-flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" /> Confirm &amp; Log Audit Trail
              </button>
            </div>
          </div>
        )}

        {activeView === 'context' && (
          <div className="border border-white/10 bg-[#090B0D] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                  PROVENANCE &amp; CITATION ARCHITECTURE
                </div>
                <h4 className="text-lg font-medium text-white">
                  Side-by-Side Source Attribution (De-Identified)
                </h4>
              </div>
              <FileText className="w-4 h-4 text-gray-400" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="p-4 border border-white/15 bg-white/[0.03] space-y-1">
                  <div className="text-[10px] font-mono text-[#D4FF00]">CITATION [01]</div>
                  <p className="text-xs text-gray-200 leading-relaxed">
                    &ldquo;Standard operating threshold requires dual verification when variance exceeds the defined tolerance band.&rdquo;
                  </p>
                </div>
                <div className="p-4 border border-white/10 bg-white/[0.01] space-y-1">
                  <div className="text-[10px] font-mono text-gray-500">CITATION [02]</div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Historical resolution log matched 98.2% with automated routing template.
                  </p>
                </div>
              </div>

              <div className="p-5 border border-white/10 bg-black/50 flex flex-col justify-between space-y-4 font-mono text-xs">
                <div className="text-gray-500">DOCUMENT VIEWER // [SANITIZED VIEW]</div>
                <div className="space-y-2 py-6">
                  <div className="h-2 w-3/4 bg-white/10" />
                  <div className="h-2 w-full bg-white/10" />
                  <div className="p-2 border border-[#D4FF00]/60 bg-[#D4FF00]/10 text-[#D4FF00] text-[11px]">
                    Highlighted Clause 4.2 &mdash; Verified Ground Truth
                  </div>
                  <div className="h-2 w-5/6 bg-white/10" />
                </div>
                <div className="text-[10px] text-gray-500">
                  Ready to replace with your custom de-identified Figma exports.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
