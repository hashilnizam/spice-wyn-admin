"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { MapPin } from "lucide-react"

export default function MapsPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Maps</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Maps</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6 h-96 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="mx-auto mb-4 text-blue-500" size={48} />
            <p className="text-gray-400">Map integration would appear here</p>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
