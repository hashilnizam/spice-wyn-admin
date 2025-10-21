"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { BookOpen, Video, FileText } from "lucide-react"

export default function LearningPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Learning</h1>
          <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
            <span>Dashboard</span>
            <span>›</span>
            <span className="text-blue-500">Learning</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6 text-center">
            <BookOpen className="mx-auto mb-4 text-blue-500" size={48} />
            <h3 className="text-lg font-semibold text-white mb-2">Documentation</h3>
            <p className="text-sm text-gray-400">Read the docs</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6 text-center">
            <Video className="mx-auto mb-4 text-green-500" size={48} />
            <h3 className="text-lg font-semibold text-white mb-2">Video Tutorials</h3>
            <p className="text-sm text-gray-400">Watch and learn</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6 text-center">
            <FileText className="mx-auto mb-4 text-purple-500" size={48} />
            <h3 className="text-lg font-semibold text-white mb-2">Guides</h3>
            <p className="text-sm text-gray-400">Step-by-step guides</p>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
