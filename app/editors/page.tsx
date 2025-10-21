"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function EditorsPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Editors</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Editors</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <textarea
            className="w-full h-64 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white resize-none"
            placeholder="Start typing..."
          />
        </div>
      </div>
    </LayoutWrapper>
  )
}
