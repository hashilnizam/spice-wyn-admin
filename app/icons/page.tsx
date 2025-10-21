"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Heart, Star, Home, User, Settings, Search } from "lucide-react"

export default function IconsPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Icons</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Icons</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
            {[Heart, Star, Home, User, Settings, Search].map((Icon, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <Icon className="text-blue-500" size={32} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
