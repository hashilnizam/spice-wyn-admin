"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function ButtonsPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Buttons</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Buttons</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <div className="flex flex-wrap gap-4">
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">Primary</button>
            <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg">Success</button>
            <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg">Danger</button>
            <button className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg">Warning</button>
            <button className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg">Secondary</button>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
