"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"

export default function UIKitsPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">UI Kits</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">UI Kits</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {["Buttons", "Cards", "Modals", "Alerts", "Badges", "Forms"].map((item) => (
            <div key={item} className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white">{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </LayoutWrapper>
  )
}
