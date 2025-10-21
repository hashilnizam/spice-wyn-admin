"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function StarterKitPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Starter Kit</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Starter Kit</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <p className="text-gray-400">Starter templates and boilerplate code for quick development.</p>
        </div>
      </div>
    </LayoutWrapper>
  )
}
