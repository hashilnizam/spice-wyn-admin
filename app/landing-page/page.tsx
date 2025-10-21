"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function LandingPagePage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Landing Page</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Landing Page</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Welcome to SPICEWYN</h2>
          <p className="text-gray-400 mb-6">Your complete admin dashboard solution</p>
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">Get Started</button>
        </div>
      </div>
    </LayoutWrapper>
  )
}
