"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function SearchResultPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Search Results</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Search Results</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <p className="text-gray-400">Search results will appear here.</p>
        </div>
      </div>
    </LayoutWrapper>
  )
}
