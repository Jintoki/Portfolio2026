'use client'

import React, { useState } from 'react'

export default function PreviewPauseWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const [paused, setPaused] = useState(false)

  if (paused) {
    return (
      <div className="min-h-screen bg-[#090B0D] text-gray-400 flex flex-col items-center justify-center p-6 font-mono text-xs gap-4">
        <p className="text-gray-500">
          Preview DOM unloaded for zero-lag iPad typing.
        </p>
        <button
          onClick={() => setPaused(false)}
          className="px-4 py-2 border border-white/20 text-white hover:border-[#D4FF00] hover:text-[#D4FF00]"
        >
          Resume Live Preview
        </button>
      </div>
    )
  }

  return (
    <>
      <button
        onClick={() => setPaused(true)}
        title="Unload preview DOM while typing on iPad"
        className="fixed bottom-4 right-4 z-50 px-3 py-1.5 bg-[#090B0D] border border-white/15 text-[10px] font-mono uppercase tracking-wider text-gray-400 hover:text-white hover:border-white/40"
      >
        Pause Preview
      </button>
      {children}
    </>
  )
}
