"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function InternationalizePage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Internationalization</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Internationalize</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <div className="flex gap-2">
            {["English", "Spanish", "French", "German", "Chinese"].map((lang) => (
              <button key={lang} className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm">
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
