'use client'

import { useState } from 'react'

interface Tab {
  id: string
  label: string
}

interface TabsProps {
  tabs: Tab[]
  defaultTab?: string
  onTabChange?: (tabId: string) => void
  children: (activeTab: string) => React.ReactNode
}

export default function Tabs({ tabs, defaultTab, onTabChange, children }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id || '')

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId)
    onTabChange?.(tabId)
  }

  return (
    <div>
      {/* Pinned under the nav while scrolling; scrolls sideways on narrow screens */}
      <div className="sticky top-16 z-40 -mx-6 sm:-mx-10 px-6 sm:px-10 py-3 mb-8 bg-gradient-to-b from-canvas from-70% to-transparent overflow-x-auto no-scrollbar">
        <div
          role="tablist"
          className="inline-flex gap-1.5 p-1.5 rounded-full border border-white/[0.12] bg-white/[0.05] backdrop-blur-md whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`px-4 sm:px-5 py-2 rounded-full border text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-accent/20 border-accent/40 text-white'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div>{children(activeTab)}</div>
    </div>
  )
}
