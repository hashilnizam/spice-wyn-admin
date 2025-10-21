"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { BookOpen, Search } from "lucide-react"

export default function KnowledgebasePage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Knowledgebase</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Knowledgebase</span>
          </div>
        </div>
        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full pl-12 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["Getting Started", "API Reference", "Troubleshooting"].map((topic) => (
              <div key={topic} className="p-6 bg-gray-800/30 border border-gray-800 rounded-lg text-center">
                <BookOpen className="mx-auto mb-3 text-blue-500" size={32} />
                <h3 className="text-base font-semibold text-white">{topic}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
