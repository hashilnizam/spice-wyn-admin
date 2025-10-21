"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Search, Filter, Clock } from "lucide-react"
import { useState } from "react"

export default function SearchBoardPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Search Board</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Search Board</span>
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[#242841] border border-gray-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center justify-center gap-2">
              <Search size={18} />
              Search
            </button>
            <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium flex items-center justify-center gap-2">
              <Filter size={18} />
              Filters
            </button>
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Searches</h2>
          <div className="space-y-2">
            {["Dashboard analytics", "User management", "Product inventory", "Sales reports"].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 cursor-pointer"
              >
                <Clock className="text-gray-400" size={18} />
                <span className="text-sm text-white">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
