"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function WidgetsPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Widgets</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Widgets</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Widget {item}</h3>
              <p className="text-sm text-gray-400">Widget content and functionality goes here.</p>
            </div>
          ))}
        </div>
      </div>
    </LayoutWrapper>
  )
}
